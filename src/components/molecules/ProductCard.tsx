import Link from "next/link";
import { ArrowUpRight, MessageCircle, Package } from "lucide-react";
import { CdnImage } from "@/components/atoms/CdnImage";
import type { Product } from "@/types";
import { PRODUCT_CATEGORY_LABELS, USE_CASE_LABELS } from "@/data/products";
import { categoryVisual, toneStyle, USE_CASE_ICONS } from "@/lib/category-visuals";
import { whatsappUrl } from "@/lib/constants";
import { cn } from "@/lib/utils";

type ProductCardProps = {
  product: Product;
  className?: string;
  priority?: boolean;
};

export function ProductCard({ product, className, priority }: ProductCardProps) {
  const visual = categoryVisual(product.category);
  const Icon = visual.icon;
  const categoryLabel = PRODUCT_CATEGORY_LABELS[product.category] ?? product.category;
  const href = `/yapi-malzemeleri/${product.slug}`;

  return (
    <article
      style={toneStyle(product.category)}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-[1.6rem] border border-earth-400/10 bg-white shadow-premium transition duration-500 hover:-translate-y-1 hover:shadow-premium-hover",
        className,
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-mist-100">
        <CdnImage
          src={product.image}
          alt={`${product.title} — ${categoryLabel}, ${product.brand} · Turhal / Tokat`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition duration-700 group-hover:scale-[1.06]"
          priority={priority}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950/70 via-ink-950/5 to-transparent" />

        <span className="tone-solid absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full py-1 pl-1.5 pr-3 text-[11px] font-bold uppercase tracking-wider shadow-sm">
          <span className="grid size-5 place-items-center rounded-full bg-white/20">
            <Icon className="size-3" aria-hidden />
          </span>
          {categoryLabel}
        </span>

        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
          <span className="rounded-lg bg-white/95 px-2.5 py-1 text-xs font-bold tracking-wide text-ink-900 shadow-sm">
            {product.brand}
          </span>
          {product.unit && (
            <span className="inline-flex items-center gap-1 rounded-lg bg-ink-950/55 px-2 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
              <Package className="size-3" aria-hidden />
              {product.unit}
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5 md:p-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[color:var(--tone)]">
          {visual.tagline}
        </p>
        <h3 className="mt-2 font-display text-xl font-semibold leading-snug text-ink-900 transition group-hover:text-forest-800">
          <Link
            href={href}
            className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
          >
            {product.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-500">
          {product.description}
        </p>

        {product.useCases.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Kullanım alanları">
            {product.useCases.map((u) => {
              const UseIcon = USE_CASE_ICONS[u];
              return (
                <li
                  key={u}
                  className="inline-flex items-center gap-1 rounded-full bg-ivory-100 px-2.5 py-1 text-[11px] font-semibold text-ink-700"
                >
                  {UseIcon && <UseIcon className="size-3 text-forest-700" aria-hidden />}
                  {USE_CASE_LABELS[u]}
                </li>
              );
            })}
          </ul>
        )}

        <div className="h-5 shrink-0" aria-hidden />
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-earth-400/10 pt-4">
          <a
            href={whatsappUrl(
              `Merhaba, ${product.title} (${product.brand}) için güncel fiyat ve stok bilgisi almak istiyorum.`,
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="relative z-10 inline-flex items-center gap-1.5 rounded-full bg-[#1f8f4e]/10 px-3 py-1.5 text-xs font-bold text-[#17713d] transition hover:bg-[#1f8f4e] hover:text-white"
          >
            <MessageCircle className="size-3.5" aria-hidden />
            Fiyat sor
          </a>
          <span className="inline-flex items-center gap-1 text-sm font-semibold text-forest-800">
            İncele
            <span className="grid size-7 place-items-center rounded-full bg-forest-50 transition group-hover:bg-forest-800 group-hover:text-white">
              <ArrowUpRight className="size-3.5" aria-hidden />
            </span>
          </span>
        </div>
      </div>
    </article>
  );
}
