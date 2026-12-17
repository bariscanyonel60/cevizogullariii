import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Clock, MapPin, Navigation, Package, Phone, Store } from "lucide-react";
import { CdnImage } from "@/components/atoms/CdnImage";
import { LazyQuoteForm } from "@/components/organisms/shared/LazyQuoteForm";
import { CategoryLandingView } from "@/components/organisms/catalog/CategoryLandingView";
import { Breadcrumbs } from "@/components/molecules/Breadcrumbs";
import { Button } from "@/components/atoms/Button";
import { JsonLd } from "@/components/atoms/JsonLd";
import { ProductCard } from "@/components/molecules/ProductCard";
import { WhatsAppPriceButton } from "@/components/molecules/WhatsAppPriceButton";
import { PRODUCT_CATEGORY_LABELS, USE_CASE_LABELS } from "@/data/products";
import {
  brandHref,
  brandLinksForProduct,
  brandPages,
  CATEGORY_INDEX_MIN_PRODUCTS,
  CATEGORY_LANDING_SLUGS,
  CATEGORY_LANDINGS,
  categoryHref,
  getCategoryLandingBySlug,
  relatedPostsForProduct,
  type CategoryLanding,
} from "@/lib/catalog";
import {
  getBlogPosts,
  getBrands,
  getProductBySlug,
  getProducts,
} from "@/lib/cms-store";
import { MAPS_DIRECTIONS_URL, SITE } from "@/lib/constants";
import { categoryVisual, toneStyle, USE_CASE_ICONS } from "@/lib/category-visuals";
import {
  breadcrumbJsonLd,
  buildMetadata,
  productImageAlt,
  productJsonLd,
  productSeoDescription,
  productSeoTitle,
} from "@/lib/seo";
import type { Product } from "@/types";

type Props = { params: Promise<{ slug: string }> };

export const revalidate = 60;

export async function generateStaticParams() {
  const products = await getProducts();
  return [
    ...CATEGORY_LANDING_SLUGS.map((slug) => ({ slug })),
    ...products.map((p) => ({ slug: p.slug })),
  ];
}

function productsInCategory(landing: CategoryLanding, products: Product[]) {
  return products.filter((product) => product.category === landing.key);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;

  const landing = getCategoryLandingBySlug(slug);
  if (landing) {
    const count = productsInCategory(landing, await getProducts()).length;
    return buildMetadata({
      title: landing.title,
      description: landing.description,
      path: categoryHref(landing.key),
      noIndex: count < CATEGORY_INDEX_MIN_PRODUCTS,
    });
  }

  const product = await getProductBySlug(slug);
  if (!product) {
    return buildMetadata({
      title: "Ürün bulunamadı",
      description: "Aradığınız ürün bulunamadı.",
      path: "/yapi-malzemeleri",
      noIndex: true,
    });
  }
  return buildMetadata({
    title: productSeoTitle(product),
    description: productSeoDescription(product),
    path: `/yapi-malzemeleri/${product.slug}`,
    image: product.image,
  });
}

export default async function YapiMalzemeleriSlugPage({ params }: Props) {
  const { slug } = await params;
  const landing = getCategoryLandingBySlug(slug);
  if (landing) return <CategoryPage landing={landing} />;
  return <ProductDetail slug={slug} />;
}

async function CategoryPage({ landing }: { landing: CategoryLanding }) {
  const [products, brands] = await Promise.all([getProducts(), getBrands()]);
  const items = productsInCategory(landing, products);
  const pages = brandPages(brands, products);
  const categoryBrands = pages.filter((page) =>
    page.products.some((product) => product.category === landing.key),
  );
  const relatedCategories = Object.values(CATEGORY_LANDINGS)
    .filter((other) => other.key !== landing.key)
    .map((other) => ({
      key: other.key,
      count: productsInCategory(other, products).length,
    }))
    .filter((entry) => entry.count > 0);

  return (
    <CategoryLandingView
      landing={landing}
      products={items}
      brands={categoryBrands}
      relatedCategories={relatedCategories}
    />
  );
}

async function ProductDetail({ slug }: { slug: string }) {
  const [product, allProducts, brands, posts] = await Promise.all([
    getProductBySlug(slug),
    getProducts(),
    getBrands(),
    getBlogPosts(),
  ]);
  if (!product) notFound();

  const others = allProducts.filter((item) => item.slug !== product.slug);
  const related = [
    ...others.filter((item) => item.category === product.category),
    ...others.filter(
      (item) =>
        item.category !== product.category &&
        item.useCases.some((u) => product.useCases.includes(u)),
    ),
  ].slice(0, 3);
  const productBrands = brandLinksForProduct(product, brandPages(brands, allProducts));
  const relatedPosts = relatedPostsForProduct(product, posts);
  const categoryLabel = PRODUCT_CATEGORY_LABELS[product.category];
  const categoryPath = categoryHref(product.category);
  const visual = categoryVisual(product.category);
  const CategoryIcon = visual.icon;

  const schemas = [
    productJsonLd(
      product,
      productBrands.map((brand) => brand.name),
    ),
    breadcrumbJsonLd([
      { name: "Ana Sayfa", path: "/" },
      { name: "Yapı Malzemeleri", path: "/yapi-malzemeleri" },
      { name: categoryLabel, path: categoryPath },
      { name: product.title, path: `/yapi-malzemeleri/${product.slug}` },
    ]),
  ];

  return (
    <>
      <JsonLd data={schemas} />
      <section
        style={toneStyle(product.category)}
        className="relative overflow-hidden border-b border-earth-400/10 bg-gradient-to-b from-forest-50/70 via-ivory-50 to-transparent pt-32 pb-12 md:pt-40 md:pb-16"
      >
        <div className="bg-grain pointer-events-none absolute inset-0 opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />
        <div className="container-wide relative">
          <Breadcrumbs
            items={[
              { label: "Ana Sayfa", href: "/" },
              { label: "Yapı Malzemeleri", href: "/yapi-malzemeleri" },
              { label: categoryLabel, href: categoryPath },
              { label: product.title },
            ]}
          />
          <div className="grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
            <div className="relative">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-mist-100 shadow-premium-hover">
                <CdnImage
                  src={product.image}
                  alt={productImageAlt(product)}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950/45 via-transparent to-transparent" />
                <span className="tone-solid absolute left-4 top-4 inline-flex items-center gap-2 rounded-full py-1.5 pl-1.5 pr-4 text-xs font-bold uppercase tracking-wider shadow-sm">
                  <span className="grid size-6 place-items-center rounded-full bg-white/20">
                    <CategoryIcon className="size-3.5" aria-hidden />
                  </span>
                  {categoryLabel}
                </span>
                <span className="absolute bottom-4 left-4 rounded-xl bg-white/95 px-3 py-1.5 text-sm font-bold text-ink-900 shadow-sm">
                  {product.brand}
                </span>
              </div>
            </div>

            <div className="flex flex-col">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[color:var(--tone)]">
                {visual.tagline}
              </p>
              <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-ink-900 text-balance md:text-5xl">
                {product.title}
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-ink-700">
                {product.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {productBrands.length > 0 ? (
                  productBrands.map((brand) => (
                    <Link
                      key={brand.slug}
                      href={brandHref(brand.slug)}
                      className="rounded-full border border-earth-400/20 bg-white px-3 py-1 text-xs font-bold text-ink-900 transition hover:border-forest-700/40 hover:text-forest-800"
                    >
                      {brand.name}
                    </Link>
                  ))
                ) : (
                  <span className="rounded-full border border-earth-400/20 bg-white px-3 py-1 text-xs font-bold text-ink-900">
                    {product.brand}
                  </span>
                )}
                <Link
                  href={categoryPath}
                  className="tone-chip inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold transition hover:brightness-95"
                >
                  <CategoryIcon className="size-3.5" aria-hidden />
                  {categoryLabel}
                </Link>
                {product.useCases.map((u) => {
                  const UseIcon = USE_CASE_ICONS[u];
                  return (
                    <span
                      key={u}
                      className="inline-flex items-center gap-1.5 rounded-full bg-ivory-100 px-3 py-1 text-xs font-semibold text-ink-700"
                    >
                      {UseIcon && <UseIcon className="size-3.5 text-forest-700" aria-hidden />}
                      {USE_CASE_LABELS[u]}
                    </span>
                  );
                })}
              </div>

              <dl className="mt-7 overflow-hidden rounded-2xl border border-earth-400/10 bg-white shadow-sm">
                <div className="flex items-center justify-between gap-4 px-5 py-3.5 text-sm">
                  <dt className="inline-flex items-center gap-2 text-ink-500">
                    <Package className="size-4 text-forest-700" aria-hidden />
                    Satış birimi
                  </dt>
                  <dd className="text-right font-semibold text-ink-900">{product.unit}</dd>
                </div>
                {product.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex items-center justify-between gap-4 border-t border-earth-400/10 px-5 py-3.5 text-sm"
                  >
                    <dt className="text-ink-500">{spec.label}</dt>
                    <dd className="text-right font-semibold text-ink-900">{spec.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-7 flex flex-wrap gap-3">
                <WhatsAppPriceButton productTitle={product.title} />
                <Button asChild variant="secondary">
                  <a href={SITE.phoneHref}>
                    <Phone className="size-4" aria-hidden />
                    Hemen Ara
                  </a>
                </Button>
                <Button asChild variant="ghost">
                  <Link href="#teklif-formu">Teklif Al</Link>
                </Button>
                {product.catalogPdf && (
                  <Button asChild variant="ghost">
                    <a href={product.catalogPdf}>PDF Katalog</a>
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container-wide py-10 md:py-14">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-earth-400/10 bg-white p-5 shadow-sm">
            <span className="grid size-10 place-items-center rounded-xl bg-forest-50 text-forest-800">
              <Store className="size-5" aria-hidden />
            </span>
            <p className="mt-4 font-display text-lg font-semibold text-ink-900">
              Fiyat ve stok
            </p>
            <p className="mt-1 text-sm leading-relaxed text-ink-500">
              Fiyat ve stok değişkendir; güncel bilgiyi telefon veya WhatsApp
              üzerinden aynı gün veriyoruz.
            </p>
          </div>
          <div className="rounded-2xl border border-earth-400/10 bg-white p-5 shadow-sm">
            <span className="grid size-10 place-items-center rounded-xl bg-forest-50 text-forest-800">
              <MapPin className="size-5" aria-hidden />
            </span>
            <p className="mt-4 font-display text-lg font-semibold text-ink-900">
              Mağaza
            </p>
            <p className="mt-1 text-sm leading-relaxed text-ink-500">{SITE.address}</p>
            <a
              href={MAPS_DIRECTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-forest-800 hover:underline"
            >
              <Navigation className="size-4" aria-hidden />
              Yol tarifi al
            </a>
          </div>
          <div className="rounded-2xl border border-earth-400/10 bg-white p-5 shadow-sm">
            <span className="grid size-10 place-items-center rounded-xl bg-forest-50 text-forest-800">
              <Clock className="size-5" aria-hidden />
            </span>
            <p className="mt-4 font-display text-lg font-semibold text-ink-900">
              Çalışma saatleri
            </p>
            <p className="mt-1 text-sm leading-relaxed text-ink-500">{SITE.hours}</p>
          </div>
        </div>
      </section>
      {related.length > 0 && (
        <section className="container-wide pb-12 md:pb-16">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">{categoryLabel}</p>
              <h2 className="mt-2 font-display text-3xl font-semibold">Benzer ürünler</h2>
            </div>
            <Link
              href={categoryPath}
              className="text-sm font-semibold text-forest-800 hover:underline"
            >
              Tüm {categoryLabel} ürünleri
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ProductCard key={item.slug} product={item} />
            ))}
          </div>
        </section>
      )}
      {relatedPosts.length > 0 && (
        <section className="container-wide pb-12 md:pb-16">
          <h2 className="mb-4 font-display text-2xl font-semibold">İlgili rehberler</h2>
          <ul className="grid gap-4 md:grid-cols-2">
            {relatedPosts.map((post) => (
              <li key={post.slug}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="block h-full rounded-2xl bg-white p-5 shadow-sm transition hover:shadow-premium"
                >
                  <span className="font-display text-lg font-semibold text-ink-900">
                    {post.title}
                  </span>
                  <span className="mt-1 block text-sm text-ink-500">{post.excerpt}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
      <section id="teklif-formu" className="container-wide scroll-mt-28 pb-16">
        <h2 className="mb-6 font-display text-2xl font-semibold">Teklif Formu</h2>
        <LazyQuoteForm defaultType="boya" />
      </section>
    </>
  );
}
