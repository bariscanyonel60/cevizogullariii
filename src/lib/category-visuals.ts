import type { CSSProperties } from "react";
import {
  Boxes,
  Brush,
  Building2,
  Construction,
  Cylinder,
  Hammer,
  House,
  LayoutGrid,
  PaintRoller,
  Sofa,
  ThermometerSnowflake,
  TreePine,
  Trees,
  type LucideIcon,
} from "lucide-react";
import type { ProductCategory, ProductUseCase } from "@/types";

export type CategoryVisual = {
  icon: LucideIcon;
  /** Kategorinin ana rengi; kart, rozet ve filtrelerde aynı ton kullanılır. */
  tone: string;
  /** Kategori başlığının altında görünen kısa anlam satırı. */
  tagline: string;
};

/**
 * Her ürün kategorisinin görsel kimliği. Ürün fotoğrafı ne olursa olsun,
 * kartın ikon ve rengi başlıktaki ürün grubunu ilk bakışta anlatır.
 */
export const CATEGORY_VISUALS: Record<ProductCategory, CategoryVisual> = {
  boya: { icon: PaintRoller, tone: "#b4532a", tagline: "Renk ve yüzey koruma" },
  izolasyon: {
    icon: ThermometerSnowflake,
    tone: "#2f6f8f",
    tagline: "Isı ve enerji tasarrufu",
  },
  cati: { icon: House, tone: "#8a3b2e", tagline: "Kiremit, membran, oluk" },
  cephe: { icon: Building2, tone: "#55606e", tagline: "Sıva ve cephe kaplama" },
  orman: { icon: Trees, tone: "#295b2d", tagline: "OSB, kontrplak, kereste" },
  cimento: { icon: Boxes, tone: "#6b6f76", tagline: "Harç, beton, yapıştırıcı" },
  siva: { icon: Brush, tone: "#9a7448", tagline: "Alçı, sıva, macun" },
  demir: { icon: Construction, tone: "#3f4650", tagline: "İnşaat demiri ve hasır" },
  ahsap: { icon: TreePine, tone: "#8b5a2b", tagline: "Kereste ve kalıp" },
  boru: { icon: Cylinder, tone: "#2e7d6b", tagline: "Tesisat ve PVC" },
  nalbur: { icon: Hammer, tone: "#a8863a", tagline: "Çivi, vida, civata" },
};

export const USE_CASE_ICONS: Record<ProductUseCase, LucideIcon> = {
  "dis-cephe": Building2,
  "ic-mekan": Sofa,
  cati: House,
  genel: LayoutGrid,
};

const FALLBACK_VISUAL: CategoryVisual = {
  icon: LayoutGrid,
  tone: "#295b2d",
  tagline: "Yapı malzemesi",
};

export function categoryVisual(category: string): CategoryVisual {
  return CATEGORY_VISUALS[category as ProductCategory] ?? FALLBACK_VISUAL;
}

/** `tone-*` yardımcı sınıflarının okuduğu CSS değişkeni. */
export function toneStyle(category: string): CSSProperties {
  return { "--tone": categoryVisual(category).tone } as CSSProperties;
}
