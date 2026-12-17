import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PRODUCT_CATEGORY_LABELS } from "@/data/products";
import { categoryHref } from "@/lib/catalog";
import { categoryVisual, toneStyle } from "@/lib/category-visuals";
import { cn } from "@/lib/utils";
import type { Product, ProductCategory } from "@/types";

/** Ürünü olan kategorileri, kendi ikon ve renkleriyle bağlantı şeridi olarak gösterir. */
export function CategoryRail({
  products,
  className,
}: {
  products: Product[];
  className?: string;
}) {
  const counts = new Map<ProductCategory, number>();
  for (const product of products) {
    counts.set(product.category, (counts.get(product.category) ?? 0) + 1);
  }
  const categories = (Object.keys(PRODUCT_CATEGORY_LABELS) as ProductCategory[]).filter(
    (key) => (counts.get(key) ?? 0) > 0,
  );
  if (categories.length === 0) return null;

  return (
    <nav
      aria-label="Ürün kategorileri"
      className={cn(
        "scrollbar-none -mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-2 md:mx-0 md:flex-wrap md:overflow-visible md:px-0",
        className,
      )}
    >
      {categories.map((key) => {
        const visual = categoryVisual(key);
        const Icon = visual.icon;
        return (
          <Link
            key={key}
            href={categoryHref(key)}
            style={toneStyle(key)}
            className="group inline-flex shrink-0 snap-start items-center gap-3 rounded-2xl border border-earth-400/15 bg-white py-2.5 pl-2.5 pr-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-premium"
          >
            <span className="tone-chip grid size-10 place-items-center rounded-xl transition group-hover:tone-solid">
              <Icon className="size-5" aria-hidden />
            </span>
            <span className="leading-tight">
              <span className="block text-sm font-bold text-ink-900">
                {PRODUCT_CATEGORY_LABELS[key]}
              </span>
              <span className="text-xs text-ink-500">
                {counts.get(key)} ürün · {visual.tagline}
              </span>
            </span>
            <ArrowUpRight
              className="size-4 text-ink-400 transition group-hover:text-[color:var(--tone)]"
              aria-hidden
            />
          </Link>
        );
      })}
    </nav>
  );
}
