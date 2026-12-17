import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, FileText, PaintBucket, Home } from "lucide-react";
import { categoryVisual, toneStyle } from "@/lib/category-visuals";
import { CdnImage } from "@/components/atoms/CdnImage";
import { PageHero } from "@/components/organisms/shared/PageHero";
import { ProductFilters } from "@/components/organisms/shared/ProductFilters";
import { Button } from "@/components/atoms/Button";
import { Reveal } from "@/components/molecules/Reveal";
import { HomeFaqSection } from "@/components/organisms/home/HomeFaqSection";
import { PRODUCTS_FAQS } from "@/data/page-faqs";
import { brandHref, brandPages, categoryHref } from "@/lib/catalog";
import {
  getBrands,
  getCategoryShowcase,
  getExteriorPackage,
  getProducts,
} from "@/lib/cms-store";
import { JsonLd } from "@/components/atoms/JsonLd";
import {
  breadcrumbJsonLd,
  buildMetadata,
  faqJsonLd,
  itemListJsonLd,
  webPageJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Yapı Malzemeleri Kataloğu · Boya Mantolama OSB",
  description:
    "Permolit boya, EPS/XPS mantolama, çatı, OSB ve nalbur. Turhal reyonundan stok ve teklif — Cevizoğulları Yapı Market.",
  path: "/yapi-malzemeleri",
  keywords: [
    "Tokat yapı malzemeleri",
    "Turhal yapı market",
    "Tokat mantolama",
    "Turhal boya",
    "Tokat OSB",
    "Tokat yalıtım",
  ],
});

export const revalidate = 60;

export default async function ProductsPage() {
  const [products, brands, showcase, exterior] = await Promise.all([
    getProducts(),
    getBrands(),
    getCategoryShowcase(),
    getExteriorPackage(),
  ]);
  const brandLinks = new Map(
    brandPages(brands, products).map((page) => [page.name, page.slug]),
  );

  return (
    <>
      <JsonLd
        data={[
          webPageJsonLd({
            path: "/yapi-malzemeleri",
            name: "Tokat Yapı Malzemeleri · Turhal Yapı Market",
            description:
              "Permolit boya, mantolama, yalıtım, çatı ve yapı malzemeleri — Turhal / Tokat.",
          }),
          breadcrumbJsonLd([
            { name: "Ana Sayfa", path: "/" },
            { name: "Yapı Market", path: "/yapi-malzemeleri" },
          ]),
          itemListJsonLd({
            path: "/yapi-malzemeleri",
            name: "Yapı malzemesi kategorileri",
            items: showcase.map((c) => ({
              name: c.label,
              path: categoryHref(c.key),
            })),
          }),
          faqJsonLd(PRODUCTS_FAQS),
        ]}
      />
      <PageHero
        eyebrow="Turhal Yapı Market"
        title="Yapı Malzemeleri & Ürünler"
        description="Boya, mantolama, yalıtım, çatı, çimento ve nalbur. Kategoriyi seçin, ürünü bulun, fiyatı WhatsApp'tan sorun."
        image="/hero/market.jpg"
        imageAlt="Çimento torbaları, yalıtım levhaları ve boya kovalarıyla dolu yapı malzemeleri deposu"
        crumbs={[
          { label: "Ana Sayfa", href: "/" },
          { label: "Yapı Market" },
        ]}
      >
        <dl className="grid max-w-2xl grid-cols-3 gap-3">
          {[
            { value: products.length, label: "ürün" },
            { value: new Set(products.map((p) => p.brand)).size, label: "marka" },
            { value: new Set(products.map((p) => p.category)).size, label: "kategori" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur-sm"
            >
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <span className="block font-display text-3xl font-semibold text-white">
                  {stat.value}
                </span>
                <span className="text-xs font-semibold uppercase tracking-wider text-gold-300">
                  {stat.label}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </PageHero>

      <section id="urunler" className="container-wide scroll-mt-28 py-10 md:py-14">
        <ProductFilters items={products} />
      </section>

      <section className="container-wide py-12 md:py-16">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-forest-900 via-forest-800 to-earth-700 px-6 py-10 text-white md:px-10 md:py-12">
            <div className="pointer-events-none absolute -right-16 top-0 size-64 rounded-full bg-gold-400/20 blur-3xl" />
            <div className="relative grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-center">
              <div>
                <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">
                  <Home className="size-4" aria-hidden />
                  Evin dışı için komple çözüm
                </p>
                <h2 className="mt-4 font-display text-3xl font-semibold md:text-4xl text-balance">
                  Duvar boyasından mantolamaya — dış cephe paketiniz hazır
                </h2>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/70 md:text-base">
                  Astar, Permolit dış cephe boyası, EPS/XPS, file, sıva, membran ve
                  oluk… Tadilat veya yeni yapıda ihtiyacınız olan malzemeleri tek
                  noktadan temin edin.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button asChild variant="gold">
                    <Link href="/teklif-al">Dış Cephe Teklifi Al</Link>
                  </Button>
                  <Button asChild variant="outline">
                    <Link href="/iletisim">İletişime Geç</Link>
                  </Button>
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {exterior.map((step) => (
                  <div
                    key={step.title}
                    className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm"
                  >
                    <p className="font-display text-sm font-semibold text-gold-300">
                      {step.title}
                    </p>
                    <ul className="mt-2 space-y-1.5 text-xs text-white/70">
                      {step.items.map((item) => (
                        <li key={item} className="flex gap-2">
                          <span className="mt-1.5 size-1 shrink-0 rounded-full bg-gold-400" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="container-wide pb-8">
        <Reveal>
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Markalar</p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-ink-900">
                Büyük firmaların ürünlerini kullanıyoruz
              </h2>
            </div>
            <PaintBucket className="hidden size-8 text-forest-700 sm:block" aria-hidden />
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {brands.map((brand) => (
              <Link
                key={brand.name}
                href={
                  brandLinks.has(brand.name)
                    ? brandHref(brandLinks.get(brand.name) ?? "")
                    : "#urunler"
                }
                className="flex items-start gap-3 rounded-2xl border border-earth-400/10 bg-white p-5 shadow-sm transition hover:border-forest-700/20 hover:shadow-premium"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-forest-800 font-display text-sm font-semibold text-gold-300">
                  {brand.name.slice(0, 2).toUpperCase()}
                </span>
                <span>
                  <span className="block font-display font-semibold text-ink-900">
                    {brand.name}
                  </span>
                  <span className="mt-1 block text-sm text-ink-500">
                    {brand.blurb}
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="container-wide py-10">
        <Reveal>
          <div className="mb-8">
            <p className="eyebrow">Reyonlar</p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-ink-900">
              Kategoriye göre keşfedin
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {showcase.map((cat) => {
              const visual = categoryVisual(cat.key);
              const CatIcon = visual.icon;
              return (
              <Link
                key={cat.key}
                href={categoryHref(cat.key)}
                style={toneStyle(cat.key)}
                className="group relative overflow-hidden rounded-3xl bg-white shadow-premium transition hover:-translate-y-1 hover:shadow-premium-hover"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <CdnImage
                    src={cat.image}
                    alt={`${cat.label} kategorisi — Tokat Turhal yapı malzemeleri`}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-950/85 via-ink-950/25 to-transparent" />
                  <span className="tone-solid absolute left-4 top-4 grid size-11 place-items-center rounded-2xl shadow-premium">
                    <CatIcon className="size-5" aria-hidden />
                  </span>
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <p className="font-display text-xl font-semibold text-white">
                      {cat.label}
                    </p>
                    <p className="mt-1 line-clamp-2 text-xs text-white/75">{cat.description}</p>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-gold-300">
                      Ürünleri gör
                      <ArrowUpRight className="size-3.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                    </span>
                  </div>
                </div>
              </Link>
              );
            })}
          </div>
        </Reveal>
      </section>

      <HomeFaqSection
        faqs={PRODUCTS_FAQS}
        title="Yapı malzemeleri hakkında"
        description="Stok, mantolama kalınlığı, toplu fiyat ve teslimat."
      />

      <section className="container-wide pb-16 md:pb-24">
        <div className="flex flex-col gap-4 rounded-3xl bg-forest-950 p-6 text-white md:flex-row md:items-center md:justify-between md:p-8">
          <div className="flex items-start gap-4">
            <div className="grid size-12 place-items-center rounded-2xl bg-gold-400/15 text-gold-300">
              <FileText className="size-5" />
            </div>
            <div>
              <h2 className="font-display text-xl font-semibold text-white">
                Katalog & toplu teklif
              </h2>
              <p className="mt-1 text-sm text-white/65">
                Permolit boya, mantolama seti veya şantiye listesi için hemen
                teklif alın.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild variant="gold">
              <Link href="/teklif-al">Teklif Al</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/iletisim">İletişime Geç</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
