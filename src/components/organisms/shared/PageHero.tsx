import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { CdnImage } from "@/components/atoms/CdnImage";
import { Breadcrumbs } from "@/components/molecules/Breadcrumbs";
import { cn } from "@/lib/utils";

type PageHeroProps = {
  title: string;
  description?: string;
  crumbs: { label: string; href?: string }[];
  /** Başlığın üstündeki kısa bağlam satırı. */
  eyebrow?: string;
  /** Verilirse başlık, sayfanın konusunu anlatan görselin üzerine yerleşir. */
  image?: string;
  imageAlt?: string;
  icon?: LucideIcon;
  /** Ek içerik: istatistik, buton vb. */
  children?: ReactNode;
};

export function PageHero({
  title,
  description,
  crumbs,
  eyebrow,
  image,
  imageAlt,
  icon: Icon,
  children,
}: PageHeroProps) {
  if (image) {
    return (
      <section className="relative isolate overflow-hidden bg-forest-950 pt-36 pb-14 text-white md:pt-44 md:pb-20">
        <CdnImage
          src={image}
          alt={imageAlt ?? title}
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink-950/90 via-forest-950/70 to-forest-950/25" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-24 bg-gradient-to-t from-ink-950/40 to-transparent" />
        <div className="container-wide relative">
          <Breadcrumbs items={crumbs} inverted />
          <div className="max-w-3xl">
            {(eyebrow || Icon) && (
              <p className="eyebrow text-gold-300">
                {Icon && <Icon className="-ml-1 size-4" aria-hidden />}
                {eyebrow}
              </p>
            )}
            <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-white text-balance md:text-6xl">
              {title}
            </h1>
            {description && (
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/75 md:text-lg">
                {description}
              </p>
            )}
          </div>
          {children && <div className="mt-8">{children}</div>}
        </div>
      </section>
    );
  }

  return (
    <section className="relative overflow-hidden border-b border-earth-400/10 bg-gradient-to-br from-forest-50 via-ivory-50 to-mist-100 pt-32 pb-12 md:pt-40 md:pb-16">
      <div className="bg-grain pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="pointer-events-none absolute -right-24 top-6 size-80 rounded-full bg-gold-400/15 blur-3xl" />
      <div className="container-wide relative">
        <Breadcrumbs items={crumbs} />
        <div className="flex items-start gap-5">
          {Icon && (
            <span className="mt-1 hidden size-14 shrink-0 place-items-center rounded-2xl bg-forest-800 text-gold-300 shadow-premium md:grid">
              <Icon className="size-6" aria-hidden />
            </span>
          )}
          <div className="max-w-3xl">
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            <h1
              className={cn(
                "font-display text-4xl font-semibold tracking-tight text-ink-900 text-balance md:text-5xl",
                eyebrow && "mt-3",
              )}
            >
              {title}
            </h1>
            {description && (
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-500 md:text-lg">
                {description}
              </p>
            )}
          </div>
        </div>
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}
