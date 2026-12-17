"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import "./SiteIntro.css";

/** sessionStorage anahtarı: açılış aynı sekmede bir kez oynar. */
export const INTRO_SEEN_KEY = "cvz-intro-seen";

/** Toplam süre (ms): CSS'teki zaman çizelgesiyle aynı. */
const INTRO_DURATION = 2150;

/**
 * Siteye ilk girişte ~2 saniyelik logo açılışı.
 * Sunucuda render edilir, böylece sayfa içeriği açılıştan önce görünmez.
 * Aynı oturumda tekrar gösterilmez (layout'taki satır içi betik
 * `data-intro="seen"` ekler ve CSS katmanı gizler).
 */
export function SiteIntro() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    // Aynı oturumda görüldüyse CSS zaten gizliyor; zamanlayıcıya gerek yok.
    if (document.documentElement.dataset.intro === "seen") return;
    try {
      sessionStorage.setItem(INTRO_SEEN_KEY, "1");
    } catch {
      // Gizli modda sessionStorage kapalı olabilir; açılış yine oynar.
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(() => setVisible(false), reduce ? 700 : INTRO_DURATION);
    return () => window.clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div className="site-intro" aria-hidden="true" onClick={() => setVisible(false)}>
      <div className="site-intro__grid" />
      <div className="site-intro__stage">
        <div className="site-intro__lockup">
          <span className="site-intro__mark">
            <Image
              src="/brand/logo-mark.png"
              alt=""
              width={347}
              height={369}
              priority
              sizes="120px"
            />
          </span>
          <span className="site-intro__word">
            <Image
              src="/brand/logo-word.png"
              alt=""
              width={919}
              height={328}
              priority
              sizes="320px"
            />
            <span className="site-intro__shine" />
          </span>
        </div>
        <span className="site-intro__rule" />
        <p className="site-intro__tagline">Yapı Market &amp; İnşaat · Turhal / Tokat</p>
      </div>
    </div>
  );
}
