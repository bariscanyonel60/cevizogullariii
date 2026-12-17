"use client";

import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import {
  type CSSProperties,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Layers,
  Store,
  Trees,
  type LucideIcon,
} from "lucide-react";
import { CdnImage } from "@/components/atoms/CdnImage";
import { Reveal } from "@/components/molecules/Reveal";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { cn } from "@/lib/utils";
import "./ServicesSection.css";

type Service = { title: string; description: string; href: string };

type ServiceVisual = {
  match: string[];
  icon: LucideIcon;
  image: string;
  highlights: string[];
};

/** CMS'teki hizmet başlığına göre görsel, ikon ve öne çıkanlar. */
const SERVICE_VISUALS: ServiceVisual[] = [
  {
    match: ["orman", "kereste", "osb"],
    icon: Trees,
    image: "/media/yapi-insaat/kalip-ahsap.jpg",
    highlights: ["OSB", "Plywood", "Kalıplık kereste", "Lambri"],
  },
  {
    match: ["yalıtım", "yalitim", "cephe", "mantolama"],
    icon: Layers,
    image: "/media/yapi-insaat/villa-dis-cephe.jpg",
    highlights: ["EPS / XPS", "İzocam", "Weber", "Cephe sıvası"],
  },
  {
    match: ["inşaat", "insaat", "yapı -", "uygulama"],
    icon: Building2,
    image: "/media/yapi-insaat/ova-apt-alt-aci.jpg",
    highlights: ["Konut", "Kaba inşaat", "Cephe", "Tadilat"],
  },
  {
    match: ["market", "malzeme", "boya"],
    icon: Store,
    image: "/products/boya-rulo.jpg",
    highlights: ["Permolit boya", "Çimento", "Çatı", "Nalbur"],
  },
];

const FALLBACK_IMAGES = [
  "/products/cimento-torbalar.jpg",
  "/media/yapi-insaat/santiye-iskele-ova.jpg",
  "/products/mantolama-saha.jpg",
];

function visualFor(service: Service, index: number): ServiceVisual {
  const haystack = `${service.title} ${service.href}`.toLocaleLowerCase("tr");
  return (
    SERVICE_VISUALS.find((v) => v.match.some((m) => haystack.includes(m))) ?? {
      match: [],
      icon: Store,
      image: FALLBACK_IMAGES[index % FALLBACK_IMAGES.length],
      highlights: [],
    }
  );
}

const AUTOPLAY_MS = 5200;

export function ServicesSection({ services = [] }: { services?: Service[] }) {
  const reduce = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [emblaRef, embla] = useEmblaCarousel({
    loop: true,
    align: "start",
    skipSnaps: false,
    duration: 32,
  });
  const [selected, setSelected] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [inView, setInView] = useState(false);
  const [dragging, setDragging] = useState(false);

  const paused = reduce || hovered || !inView || dragging;

  useEffect(() => {
    if (!embla) return;
    const onSelect = () => setSelected(embla.selectedScrollSnap());
    const onDown = () => setDragging(true);
    const onSettle = () => setDragging(false);
    onSelect();
    embla.on("select", onSelect).on("reInit", onSelect);
    embla.on("pointerDown", onDown).on("settle", onSettle);
    return () => {
      embla.off("select", onSelect).off("reInit", onSelect);
      embla.off("pointerDown", onDown).off("settle", onSettle);
    };
  }, [embla]);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting && !document.hidden),
      { threshold: 0.3 },
    );
    observer.observe(node);
    const onVisibility = () => {
      if (document.hidden) setInView(false);
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  const next = useCallback(() => embla?.scrollNext(), [embla]);
  const prev = useCallback(() => embla?.scrollPrev(), [embla]);

  if (services.length === 0) return null;

  return (
    <section
      ref={sectionRef}
      id="hizmetler"
      className="svc scroll-mt-28"
      data-paused={paused ? "" : undefined}
      style={{ "--svc-interval": `${AUTOPLAY_MS}ms` } as CSSProperties}
      aria-roledescription="carousel"
      aria-label="Hizmetlerimiz"
    >
      <div className="svc-bg" aria-hidden />
      <div className="container-wide relative">
        <div className="svc-layout">
          <Reveal className="svc-intro">
            <p className="eyebrow text-gold-300">Hizmetlerimiz</p>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-[1.05] text-white text-balance md:text-5xl">
              Malzemeyi satan,
              <span className="block italic text-gold-300">binayı yapan ekip</span>
            </h2>
            <p className="mt-5 max-w-sm text-base leading-relaxed text-white/65">
              Reyondan şantiyeye, kalıptan cepheye. Dört iş kolu, tek muhatap ve
              tek fatura.
            </p>

            <div className="svc-counter" aria-live="polite">
              <span className="svc-counter-now">{String(selected + 1).padStart(2, "0")}</span>
              <span className="svc-counter-sep" />
              <span>{String(services.length).padStart(2, "0")}</span>
            </div>

            <div className="mt-6 flex items-center gap-2">
              <button type="button" onClick={prev} aria-label="Önceki hizmet" className="svc-arrow">
                <ArrowLeft className="size-5" aria-hidden />
              </button>
              <button type="button" onClick={next} aria-label="Sonraki hizmet" className="svc-arrow">
                <ArrowRight className="size-5" aria-hidden />
              </button>
            </div>
          </Reveal>

          <div
            className="svc-viewport"
            ref={emblaRef}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onFocusCapture={() => setHovered(true)}
            onBlurCapture={() => setHovered(false)}
          >
            <div className="svc-track">
              {services.map((service, index) => {
                const visual = visualFor(service, index);
                const Icon = visual.icon;
                const isSelected = index === selected;
                return (
                  <article
                    key={service.title}
                    className={cn("svc-slide", isSelected && "is-selected")}
                    role="group"
                    aria-roledescription="slide"
                    aria-label={`${index + 1} / ${services.length}: ${service.title}`}
                  >
                    <Link href={service.href} className="svc-card">
                      <div className="svc-media">
                        <CdnImage
                          src={visual.image}
                          alt={`${service.title} — Cevizoğulları, Turhal / Tokat`}
                          fill
                          sizes="(max-width: 768px) 85vw, (max-width: 1280px) 45vw, 30vw"
                          className="object-cover"
                        />
                      </div>
                      <div className="svc-shade" aria-hidden />
                      <div className="svc-top">
                        <span className="svc-icon">
                          <Icon className="size-5" aria-hidden />
                        </span>
                        <span className="svc-num">{String(index + 1).padStart(2, "0")}</span>
                      </div>
                      <div className="svc-body">
                        <h3 className="font-display text-2xl font-semibold text-white md:text-3xl">
                          {service.title}
                        </h3>
                        <p className="svc-desc">{service.description}</p>
                        {visual.highlights.length > 0 && (
                          <ul className="svc-tags">
                            {visual.highlights.map((tag) => (
                              <li key={tag}>{tag}</li>
                            ))}
                          </ul>
                        )}
                        <span className="svc-cta">
                          Keşfet
                          <ArrowUpRight className="size-4" aria-hidden />
                        </span>
                      </div>
                      <span className="svc-bar" aria-hidden>
                        {isSelected && (
                          <i key={`bar-${selected}`} onAnimationEnd={next} />
                        )}
                      </span>
                    </Link>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
