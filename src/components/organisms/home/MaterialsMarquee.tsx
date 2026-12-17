import { Fragment } from "react";

const WORDS = [
  "Çimento",
  "Kereste",
  "OSB",
  "Mantolama",
  "Permolit Boya",
  "İnşaat Demiri",
  "Kiremit",
  "Plywood",
  "Alçı & Sıva",
  "Kaba İnşaat",
  "Dış Cephe",
  "Anahtar Teslim",
];

/** Sektörü tek bakışta anlatan sonsuz kayan bant. Yalnızca CSS transform. */
export function MaterialsMarquee() {
  const row = (hidden: boolean) => (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {WORDS.map((word, index) => (
        <Fragment key={`${word}-${hidden}`}>
          <span
            className={
              index % 2 === 0
                ? "px-6 font-display text-3xl font-semibold text-white md:px-10 md:text-5xl"
                : "px-6 font-display text-3xl font-semibold italic text-transparent [-webkit-text-stroke:1px_rgb(226_201_138_/_0.8)] md:px-10 md:text-5xl"
            }
          >
            {word}
          </span>
          <span className="size-2 shrink-0 rotate-45 bg-gold-400" aria-hidden />
        </Fragment>
      ))}
    </div>
  );

  return (
    <section
      aria-label="Ürün ve hizmet alanlarımız"
      className="relative overflow-hidden border-y border-white/10 bg-forest-900 py-6 md:py-8"
    >
      <div className="marquee-track flex w-max">
        {row(false)}
        {row(true)}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-forest-900 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-forest-900 to-transparent" />
    </section>
  );
}
