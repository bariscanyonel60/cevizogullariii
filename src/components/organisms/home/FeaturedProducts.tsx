import Link from "next/link";
import { Button } from "@/components/atoms/Button";
import { CategoryRail } from "@/components/molecules/CategoryRail";
import { ProductCard } from "@/components/molecules/ProductCard";
import { Reveal } from "@/components/molecules/Reveal";
import { SectionHeading } from "@/components/molecules/SectionHeading";
import type { Product } from "@/types";

export function FeaturedProducts({
  products = [],
  allProducts = [],
}: {
  products?: Product[];
  /** Kategori şeridindeki sayılar için tüm katalog. */
  allProducts?: Product[];
}) {
  const items = products.slice(0, 6);
  if (items.length === 0) return null;

  return (
    <section
      id="urunler"
      className="scroll-mt-28 bg-gradient-to-b from-mist-100/80 to-transparent py-20 md:py-28"
    >
      <div className="container-wide">
        <Reveal>
          <SectionHeading
            eyebrow="Yapı Market"
            title="Turhal yapı malzemeleri stokta"
            description="Boya, mantolama, yalıtım. Tokat yapı malzemeleri listesini Turhal’daki raftan topluyoruz."
            action={
              <Button asChild variant="secondary">
                <Link href="/yapi-malzemeleri#urunler">Tümünü Gör</Link>
              </Button>
            }
          />
        </Reveal>
        <Reveal>
          <CategoryRail products={allProducts.length ? allProducts : items} className="mb-10" />
        </Reveal>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((product, index) => (
            <Reveal key={product.id} delay={index * 0.08}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
