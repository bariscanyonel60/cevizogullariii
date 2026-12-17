"use client";

import Link from "next/link";
import {
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { ArrowLeft, ArrowRight, ChevronDown, MessageCircle } from "lucide-react";
import Image from "next/image";
import { HOME_HERO_INTERVAL, HOME_HERO_SLIDES } from "@/data/home-hero";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { whatsappUrl } from "@/lib/constants";
import { cn } from "@/lib/utils";
import "./HeroSection.css";

const SLIDES = HOME_HERO_SLIDES;
const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Giriş carousel'i. Zamanlayıcı yok: aktif sekmedeki ilerleme çubuğunun CSS
 * animasyonu bitince sonraki kareye geçilir; böylece duraklatma (hover, sekme
 * gizli, ekran dışı) tek bir `animation-play-state` ile yönetilir.
 */
export function HeroSection() {
  const reduce = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const swipeRef = useRef<{ x: number; y: number } | null>(null);
  const [active, setActive] = useState(0);
  const [previous, setPrevious] = useState<number | null>(null);
  const [hovered, setHovered] = useState(false);
  const [offscreen, setOffscreen] = useState(false);
  const [hiddenTab, setHiddenTab] = useState(false);
  // İlk kare LCP'dir; diğer karelerin görselleri tarayıcı boşa çıkınca yüklenir.
  const [loadRest, setLoadRest] = useState(false);

  const paused = reduce || hovered || offscreen || hiddenTab;

  const goTo = useCallback(
    (index: number) => {
      const next = (index + SLIDES.length) % SLIDES.length;
      if (next === active) return;
      setPrevious(active);
      setActive(next);
    },
    [active],
  );

  useEffect(() => {
    const win = window as Window & typeof globalThis;
    if (typeof win.requestIdleCallback === "function") {
      const id = win.requestIdleCallback(() => setLoadRest(true), { timeout: 2500 });
      return () => win.cancelIdleCallback(id);
    }
    const id = win.setTimeout(() => setLoadRest(true), 1500);
    return () => win.clearTimeout(id);
  }, []);

  useEffect(() => {
    const onVisibility = () => setHiddenTab(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => setOffscreen(!entry.isIntersecting),
      { threshold: 0.15 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "ArrowRight") goTo(active + 1);
    if (event.key === "ArrowLeft") goTo(active - 1);
  };

  const onPointerDown = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType === "mouse") return;
    swipeRef.current = { x: event.clientX, y: event.clientY };
  };

  const onPointerUp = (event: PointerEvent<HTMLElement>) => {
    const start = swipeRef.current;
    swipeRef.current = null;
    if (!start) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      goTo(active + (dx < 0 ? 1 : -1));
    }
  };

  const slide = SLIDES[active];

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="hero2"
      data-paused={paused ? "" : undefined}
      data-reduce={reduce ? "" : undefined}
      style={{ "--hero-interval": `${HOME_HERO_INTERVAL}ms` } as CSSProperties}
      aria-roledescription="carousel"
      aria-label="Cevizoğulları: inşaat ve yapı malzemeleri"
      onKeyDown={onKeyDown}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onPointerCancel={() => (swipeRef.current = null)}
    >
      <div className="hero2-stage" aria-live={paused ? "polite" : "off"}>
        {SLIDES.map((item, index) => {
          const isActive = index === active;
          const isPrev = index === previous;
          const showImage = index === 0 || loadRest || isActive;
          return (
            <div
              key={item.id}
              className={cn(
                "hero2-slide",
                isActive && "is-active",
                isPrev && "is-prev",
                isActive && previous === null && "is-intro",
              )}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} / ${SLIDES.length}: ${item.label}`}
              aria-hidden={!isActive}
            >
              <div className="hero2-media">
                {showImage && (
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="100vw"
                    quality={80}
                    priority={index === 0}
                    fetchPriority={index === 0 ? "high" : "low"}
                    className="hero2-img object-cover"
                    style={{ "--focus-m": item.mobileFocus } as CSSProperties}
                  />
                )}
              </div>
              <span className="hero2-edge" />
            </div>
          );
        })}
        <div className="hero2-shade" aria-hidden />
        <div className="hero2-blueprint" aria-hidden />
      </div>

      <div className="hero2-index" aria-hidden key={`n-${slide.id}`}>
        {pad(active + 1)}
      </div>

      <div className="hero2-content container-wide">
        <div className="hero2-copy" key={slide.id}>
          <h1 className="hero2-brand">
            Cevizoğulları · Tokat yapı malzemeleri ve inşaat
          </h1>
          <p className="hero2-kicker hero2-rise" style={{ "--d": "60ms" } as CSSProperties}>
            <span>{pad(active + 1)}</span>
            {slide.kicker}
          </p>
          <p className="hero2-title">
            <span className="hero2-line">
              <span style={{ "--d": "120ms" } as CSSProperties}>{slide.title[0]}</span>
            </span>
            <span className="hero2-line hero2-line--accent">
              <span style={{ "--d": "220ms" } as CSSProperties}>{slide.title[1]}</span>
            </span>
          </p>
          <p className="hero2-lead hero2-rise" style={{ "--d": "340ms" } as CSSProperties}>
            {slide.description}
          </p>
          <div className="hero2-actions hero2-rise" style={{ "--d": "440ms" } as CSSProperties}>
            <Link href={slide.cta.href} className="hero2-btn hero2-btn--gold">
              {slide.cta.label}
              <ArrowRight className="size-4" aria-hidden />
            </Link>
            <a
              href={whatsappUrl(
                "Merhaba, Cevizoğulları web sitenizden yazıyorum. Malzeme ve inşaat hakkında bilgi almak istiyorum.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="hero2-btn hero2-btn--glass"
            >
              <MessageCircle className="size-4" aria-hidden />
              WhatsApp&apos;tan Sor
            </a>
          </div>
        </div>

        <div className="hero2-controls">
          <div
            className="hero2-tabs"
            role="tablist"
            aria-label="Giriş görselleri"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
          >
            {SLIDES.map((item, index) => {
              const isActive = index === active;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`${item.label} görseline geç`}
                  onClick={() => goTo(index)}
                  className={cn("hero2-tab", isActive && "is-active", index < active && "is-done")}
                >
                  <span className="hero2-tab-num">{pad(index + 1)}</span>
                  <span className="hero2-tab-label">{item.label}</span>
                  <span className="hero2-tab-bar" aria-hidden>
                    <i
                      key={isActive ? `run-${active}` : "idle"}
                      onAnimationEnd={isActive ? () => goTo(active + 1) : undefined}
                    />
                  </span>
                </button>
              );
            })}
          </div>
          <div className="hero2-arrows">
            <button
              type="button"
              onClick={() => goTo(active - 1)}
              aria-label="Önceki görsel"
              className="hero2-arrow"
            >
              <ArrowLeft className="size-5" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => goTo(active + 1)}
              aria-label="Sonraki görsel"
              className="hero2-arrow"
            >
              <ArrowRight className="size-5" aria-hidden />
            </button>
          </div>
        </div>
      </div>

      <a href="#istatistik" className="hero2-scroll" aria-label="Aşağı kaydır">
        <span>Keşfet</span>
        <ChevronDown className="size-4" aria-hidden />
      </a>
    </section>
  );
}
