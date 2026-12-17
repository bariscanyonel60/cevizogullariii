import { randomUUID } from "node:crypto";
import { fallbackCmsSnapshot } from "@/lib/cms-fallback";
import {
  CATEGORY_SHOWCASE,
  products as catalogProducts,
} from "@/data/products";
import { trailingBlogPosts } from "@/data/blog";
import { projects as catalogProjects } from "@/data/projects";
import type { OrmanUrunleriPage } from "@/data/orman-urunleri";
import {
  deleteBlogRow,
  deleteBrandRow,
  deleteCardRow,
  deleteExteriorRow,
  deleteFaqRow,
  deleteOrmanRow,
  deleteProductRow,
  deleteProjectRow,
  deleteShowcaseRow,
  deleteStatRow,
  deleteTestimonialRow,
  ensureCmsSchema,
  getCmsTableCounts,
  readCmsSnapshotFromMysql,
  replaceCmsSnapshot,
  upsertBlogRow,
  upsertBrandRow,
  upsertCardRow,
  upsertExteriorRow,
  upsertFaqRow,
  upsertOrmanRow,
  upsertProductRow,
  upsertProjectRow,
  upsertShowcaseRow,
  upsertStatRow,
  upsertTestimonialRow,
} from "@/lib/db/cms-sql";
import {
  isDatabaseConfigured,
  isDatabaseReachable,
  markDatabaseUnreachable,
} from "@/lib/db/pool";
import type {
  CmsBrand,
  CmsCategoryShowcase,
  CmsEntity,
  CmsExteriorPackage,
  CmsFaq,
  CmsSiteCard,
  CmsSnapshot,
  FaqPage,
  NavCms,
  SiteCardKind,
} from "@/lib/cms-types";
import type {
  BlogPost,
  Product,
  Project,
  StatItem,
  Testimonial,
} from "@/types";

export type CmsRecord =
  | Product
  | CmsBrand
  | CmsCategoryShowcase
  | CmsExteriorPackage
  | BlogPost
  | Project
  | OrmanUrunleriPage
  | StatItem
  | Testimonial
  | CmsSiteCard
  | CmsFaq;

let seedPromise: Promise<void> | null = null;

async function seedIfEmpty(): Promise<void> {
  if (!seedPromise) {
    seedPromise = (async () => {
      const counts = await getCmsTableCounts();
      const empty = Object.values(counts).every((value) => value === 0);
      if (!empty) return;
      await replaceCmsSnapshot(fallbackCmsSnapshot());
    })().catch((error) => {
      seedPromise = null;
      throw error;
    });
  }
  await seedPromise;
}

async function readLiveSnapshot(): Promise<CmsSnapshot | null> {
  if (!isDatabaseConfigured() || !isDatabaseReachable()) return null;
  try {
    await ensureCmsSchema();
    await seedIfEmpty();
    const snapshot = await readCmsSnapshotFromMysql();
    if (snapshot.products.length === 0 && snapshot.posts.length === 0) {
      return null;
    }
    return snapshot;
  } catch (error) {
    markDatabaseUnreachable();
    console.error("[cms] MySQL okunamadı, statik yedek kullanılıyor", error);
    return null;
  }
}

export async function getCmsSnapshot(): Promise<CmsSnapshot> {
  return (await readLiveSnapshot()) ?? fallbackCmsSnapshot();
}

export async function getProducts(): Promise<Product[]> {
  return withCatalogProducts((await getCmsSnapshot()).products);
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  return (await getProducts()).find((item) => item.slug === slug);
}

export async function getBrands(): Promise<CmsBrand[]> {
  return (await getCmsSnapshot()).brands;
}

export async function getCategoryShowcase(): Promise<CmsCategoryShowcase[]> {
  return withCatalogShowcase((await getCmsSnapshot()).showcase);
}

export async function getExteriorPackage(): Promise<CmsExteriorPackage[]> {
  return (await getCmsSnapshot()).exterior;
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  const posts = (await getCmsSnapshot()).posts;
  const slugs = new Set(posts.map((post) => post.slug));
  return [...posts, ...trailingBlogPosts.filter((post) => !slugs.has(post.slug))];
}

export async function getPostBySlug(slug: string): Promise<BlogPost | undefined> {
  return (await getBlogPosts()).find((item) => item.slug === slug);
}

export async function getRelatedPosts(slug: string, limit = 2): Promise<BlogPost[]> {
  const posts = await getBlogPosts();
  const current = posts.find((item) => item.slug === slug);
  if (!current) return posts.slice(0, limit);
  return posts
    .filter((item) => item.slug !== slug && item.category === current.category)
    .concat(posts.filter((item) => item.slug !== slug))
    .filter((item, index, arr) => arr.findIndex((x) => x.slug === item.slug) === index)
    .slice(0, limit);
}

export async function getProjects(): Promise<Project[]> {
  return withCatalogProjects((await getCmsSnapshot()).projects);
}

function withCatalogProjects(cmsProjects: Project[]): Project[] {
  const bySlug = new Map(cmsProjects.map((item) => [item.slug, item]));
  for (const project of catalogProjects) {
    if (!bySlug.has(project.slug)) {
      bySlug.set(project.slug, project);
    }
  }
  const merged = [...bySlug.values()];
  const order = catalogProjects.map((item) => item.slug);
  merged.sort((a, b) => {
    const ai = order.indexOf(a.slug);
    const bi = order.indexOf(b.slug);
    if (ai === -1 && bi === -1) return 0;
    if (ai === -1) return 1;
    if (bi === -1) return -1;
    return ai - bi;
  });
  return merged;
}

const CATALOG_IMAGE_OVERRIDE = new Set([
  "/products/kavcim-cimento.jpg",
  "/products/saten-perdah-alcisi.jpg",
]);

/**
 * Ürüne uymayan eski hazır fotoğraflar. Veritabanındaki kayıt hâlâ bunlardan
 * birini gösteriyorsa katalogdaki yeni fotoğraf kullanılır; panelden yüklenmiş
 * özel bir görsel varsa ona dokunulmaz.
 */
const REPLACED_STOCK_IMAGES = new Set([
  "/products/nalbur-civi.jpg",
  "/products/nalbur-civata.jpg",
  "/products/nalbur-vida.jpg",
  "/products/membran-cati.jpg",
  "/products/formwork.jpg",
  "/products/kereste-yigin.jpg",
  "/products/dis-cephe-ev.jpg",
  "/products/mantolama-saha.jpg",
  "/products/xps-board.jpg",
  "/products/siva-macun.jpg",
  "/products/dekoratif-cephe.jpg",
  "/products/cimento-torbalar.jpg",
  "/products/cephe-boyali.jpg",
  "/products/ic-boya-uygulama.jpg",
  "/products/boya-rulo.jpg",
  "/products/tugla-duvar.jpg",
  "/products/izocam-yun.jpg",
  "/products/osb-panel.jpg",
  "/products/kiremit-kirmizi.jpg",
]);

function hasStaleStockImage(current: string, catalogImage: string): boolean {
  return current !== catalogImage && REPLACED_STOCK_IMAGES.has(current);
}

function withCatalogProducts(cmsProducts: Product[]): Product[] {
  const bySlug = new Map(cmsProducts.map((item) => [item.slug, item]));
  for (const product of catalogProducts) {
    const existing = bySlug.get(product.slug);
    if (!existing) {
      bySlug.set(product.slug, product);
      continue;
    }
    if (CATALOG_IMAGE_OVERRIDE.has(product.image)) {
      bySlug.set(product.slug, {
        ...existing,
        image: product.image,
        title: product.title,
        brand: product.brand,
        description: product.description,
        specs: product.specs,
      });
    } else if (hasStaleStockImage(existing.image, product.image)) {
      bySlug.set(product.slug, { ...existing, image: product.image });
    }
  }
  const merged = [...bySlug.values()];
  const order = catalogProducts.map((item) => item.slug);
  merged.sort((a, b) => {
    const ai = order.indexOf(a.slug);
    const bi = order.indexOf(b.slug);
    if (ai === -1 && bi === -1) return 0;
    if (ai === -1) return 1;
    if (bi === -1) return -1;
    return ai - bi;
  });
  return merged;
}

function withCatalogShowcase(
  cms: CmsCategoryShowcase[],
): CmsCategoryShowcase[] {
  const byKey = new Map(CATEGORY_SHOWCASE.map((item) => [item.key, item]));
  return cms.map((item) => {
    const catalog = byKey.get(item.key);
    if (catalog && CATALOG_IMAGE_OVERRIDE.has(catalog.image)) {
      return {
        ...item,
        image: catalog.image,
        description: catalog.description,
      };
    }
    if (catalog && hasStaleStockImage(item.image, catalog.image)) {
      return { ...item, image: catalog.image };
    }
    return item;
  });
}

export async function getProjectBySlug(slug: string): Promise<Project | undefined> {
  return (await getProjects()).find((item) => item.slug === slug);
}

export async function getFeaturedProjects(): Promise<Project[]> {
  return (await getProjects()).filter((item) => item.featured);
}

export async function getOrmanPages(): Promise<OrmanUrunleriPage[]> {
  return (await getCmsSnapshot()).ormanPages;
}

export async function getOrmanPage(slug: string): Promise<OrmanUrunleriPage | undefined> {
  return (await getOrmanPages()).find((item) => item.slug === slug);
}

export async function getSiteCards(kind: SiteCardKind): Promise<CmsSiteCard[]> {
  return (await getCmsSnapshot()).cards.filter((item) => item.kind === kind);
}

export async function getFaqs(page: FaqPage): Promise<CmsFaq[]> {
  return (await getCmsSnapshot()).faqs.filter((item) => item.page === page);
}

export async function getNavCms(): Promise<NavCms> {
  const snapshot = await getCmsSnapshot();
  return {
    categories: snapshot.showcase,
    ormanPages: snapshot.ormanPages,
  };
}

function requireDatabase(): void {
  if (!isDatabaseConfigured()) {
    throw new Error("MySQL yapılandırılmamış; içerik kaydı için DATABASE_* gerekli");
  }
}

export async function saveCmsEntity(
  entity: CmsEntity,
  record: CmsRecord,
): Promise<CmsSnapshot> {
  requireDatabase();
  await ensureCmsSchema();
  await seedIfEmpty();

  switch (entity) {
    case "product":
      await upsertProductRow(record as unknown as Product);
      break;
    case "brand":
      await upsertBrandRow(record as unknown as CmsBrand);
      break;
    case "showcase":
      await upsertShowcaseRow(record as unknown as CmsCategoryShowcase);
      break;
    case "exterior":
      await upsertExteriorRow(record as unknown as CmsExteriorPackage);
      break;
    case "blog":
      await upsertBlogRow(record as unknown as BlogPost);
      break;
    case "project":
      await upsertProjectRow(record as unknown as Project);
      break;
    case "orman":
      await upsertOrmanRow(record as unknown as OrmanUrunleriPage);
      break;
    case "stat":
      await upsertStatRow(record as unknown as StatItem);
      break;
    case "testimonial":
      await upsertTestimonialRow(record as unknown as Testimonial);
      break;
    case "card":
      await upsertCardRow(record as unknown as CmsSiteCard);
      break;
    case "faq":
      await upsertFaqRow(record as unknown as CmsFaq);
      break;
    default: {
      const neverEntity: never = entity;
      throw new Error(`Bilinmeyen kayıt türü: ${String(neverEntity)}`);
    }
  }

  return readCmsSnapshotFromMysql();
}

export async function deleteCmsEntity(
  entity: CmsEntity,
  id: string,
): Promise<CmsSnapshot> {
  requireDatabase();
  await ensureCmsSchema();
  let removed = false;
  switch (entity) {
    case "product":
      removed = await deleteProductRow(id);
      break;
    case "brand":
      removed = await deleteBrandRow(id);
      break;
    case "showcase":
      removed = await deleteShowcaseRow(id);
      break;
    case "exterior":
      removed = await deleteExteriorRow(id);
      break;
    case "blog":
      removed = await deleteBlogRow(id);
      break;
    case "project":
      removed = await deleteProjectRow(id);
      break;
    case "orman":
      removed = await deleteOrmanRow(id);
      break;
    case "stat":
      removed = await deleteStatRow(id);
      break;
    case "testimonial":
      removed = await deleteTestimonialRow(id);
      break;
    case "card":
      removed = await deleteCardRow(id);
      break;
    case "faq":
      removed = await deleteFaqRow(id);
      break;
    default: {
      const neverEntity: never = entity;
      throw new Error(`Bilinmeyen kayıt türü: ${String(neverEntity)}`);
    }
  }
  if (!removed) {
    throw new Error("Kayıt bulunamadı");
  }
  return readCmsSnapshotFromMysql();
}

export function newCmsId(): string {
  return randomUUID();
}
