"use client";

import Link from "next/link";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import { ArrowRight, BrickWall, Building2, HardHat, KeyRound, type LucideIcon } from "lucide-react";
import { CdnImage } from "@/components/atoms/CdnImage";
import { PRODUCT_CATEGORY_LABELS } from "@/data/products";
import { categoryHref } from "@/lib/catalog";
import { categoryVisual, toneStyle } from "@/lib/category-visuals";
import type { ProductCategory } from "@/types";
import "./BuildJourneySection.css";

type Stage = {
  title: string;
  icon: LucideIcon;
  image: string;
  alt: string;
  work: string;
  materials: ProductCategory[];
};

const STAGES: Stage[] = [
  {
    title: "Temel & kaba inşaat",
    icon: HardHat,
    image: "/media/yapi-insaat/satilik-daire-cephe.jpg",
    alt: "CVZ Yapı İnşaat kaba inşaat betonarme karkas — Turhal",
    work: "Hafriyat, kalıp, demir ve beton dökümü. Karkas sahada kendi ekibimizle yükselir.",
    materials: ["cimento", "demir", "ahsap"],
  },
  {
    title: "Duvar & ısı yalıtımı",
    icon: BrickWall,
    image: "/media/yapi-insaat/santiye-saha-poster.jpg",
    alt: "Tuğla duvarları örülmüş, çatısı kapanmış CVZ şantiyesi — Turhal",
    work: "Duvar örümü, sıva ve mantolama. Levha kalınlığını projeye göre birlikte seçeriz.",
    materials: ["izolasyon", "siva"],
  },
  {
    title: "Cephe & çatı",
    icon: Building2,
    image: "/media/yapi-insaat/ova-apt-giris.jpg",
    alt: "CVZ Ova Apartmanı tamamlanmış dış cephe — Turhal / Tokat",
    work: "Cephe kaplaması, boya ve çatı. Kiremit, membran ve oluk detayları dahil.",
    materials: ["cephe", "boya", "cati"],
  },
  {
    title: "İnce iş & anahtar teslim",
    icon: KeyRound,
    image: "/media/yapi-insaat/santiye-iskele-ova.jpg",
    alt: "İnce işleri tamamlanmış daire koridoru ve iç kapılar — CVZ Yapı İnşaat",
    work: "İç boya, tesisat, kapı ve son kontroller. Daire anahtarı ile teslim edilir.",
    materials: ["boya", "boru", "nalbur"],
  },
];

/**
 * İnşaatın aşamalarını ve her aşamada hangi malzemeyi bizim sağladığımızı
 * anlatır. Bölüm görünür olunca çizgi çizilir, aşamalar sırayla yanar.
 */
export function BuildJourneySection() {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -20% 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      id="anahtar-teslim"
      className="journey scroll-mt-28"
      data-in={inView ? "" : undefined}
    >
      <div className="journey-grid" aria-hidden />
      <div className="container-wide relative">
        <div className="journey-head">
          <div>
            <p className="eyebrow">Malzemeden anahtar teslime</p>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-[1.05] text-ink-900 text-balance md:text-5xl">
              Her katında hem işçiliğimiz
              <span className="italic text-forest-700"> hem malzememiz </span>
              var
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-ink-500">
            Bir binanın dört aşaması ve her aşamada Turhal reyonumuzdan gelen
            malzeme. Sadece malzeme alabilir ya da işi anahtar teslim
            bırakabilirsiniz.
          </p>
        </div>

        <div className="journey-rail" aria-hidden>
          <span className="journey-rail-fill" />
        </div>

        <ol className="journey-list">
          {STAGES.map((stage, index) => {
            const Icon = stage.icon;
            return (
              <li
                key={stage.title}
                className="journey-stage"
                style={{ "--i": index } as CSSProperties}
              >
                <span className="journey-dot" aria-hidden>
                  <Icon className="size-4" />
                </span>
                <div className="journey-card">
                  <div className="journey-media">
                    <CdnImage
                      src={stage.image}
                      alt={stage.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
                      className="object-cover"
                    />
                    <span className="journey-step">{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <div className="p-5 md:p-6">
                    <h3 className="font-display text-xl font-semibold text-ink-900">
                      {stage.title}
                    </h3>
                    <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.16em] text-forest-700">
                      İşçiliği bizden
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-ink-500">{stage.work}</p>
                    <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.16em] text-gold-600">
                      Malzemesi bizden
                    </p>
                    <ul className="mt-2 flex flex-wrap gap-1.5">
                      {stage.materials.map((key) => {
                        const MatIcon = categoryVisual(key).icon;
                        return (
                          <li key={key}>
                            <Link
                              href={categoryHref(key)}
                              style={toneStyle(key)}
                              className="tone-chip inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold transition hover:tone-solid"
                            >
                              <MatIcon className="size-3" aria-hidden />
                              {PRODUCT_CATEGORY_LABELS[key]}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>

        <div className="journey-foot">
          <Link href="/teklif-al" className="journey-btn">
            Projeniz için teklif alın
            <ArrowRight className="size-4" aria-hidden />
          </Link>
          <Link href="/yapi-malzemeleri" className="text-sm font-semibold text-forest-800 hover:underline">
            Sadece malzeme mi lazım? Yapı Market&apos;e göz atın
          </Link>
        </div>
      </div>
    </section>
  );
}
