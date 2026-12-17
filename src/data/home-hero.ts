/**
 * Ana sayfa giriş carousel'i: inşaat ve yapı malzemesi kimliğini birlikte
 * anlatan dört tam ekran kare.
 *
 * Görseller (public/hero/*.jpg) firmanın gerçek şantiye ve cephe fotoğrafları
 * referans alınarak tasarlanmış temsili sahnelerdir; belirli bir CVZ projesini
 * göstermezler. Alt metinler de bu yüzden sahneyi tarif eder, proje adı vermez.
 * Kompozisyon: ana konu sağda, sol üçte bir metin için sakin bırakıldı.
 */
export type HomeHeroSlide = {
  id: string;
  /** Alttaki sekmede görünen kısa ad. */
  label: string;
  kicker: string;
  title: [string, string];
  description: string;
  image: string;
  alt: string;
  /** Mobilde object-position: dar ekranda konunun kadrajda kalması için. */
  mobileFocus: string;
  cta: { label: string; href: string };
};

export const HOME_HERO_SLIDES: HomeHeroSlide[] = [
  {
    id: "insaat",
    label: "İnşaat",
    kicker: "CVZ Yapı İnşaat",
    title: ["Temelden çatıya", "biz inşa ederiz"],
    description:
      "Kalıp, beton, kaba ve ince iş. Turhal ve Tokat'ta konut projelerini kendi ekibimizle yürütüyoruz.",
    image: "/hero/insaat.jpg",
    alt: "Tokat'ta yapım aşamasındaki betonarme konut: iskele, tuğla duvarlar ve beton pompasıyla döşeme dökümü",
    mobileFocus: "62% 50%",
    cta: { label: "Projelerimiz", href: "/yapi-insaat" },
  },
  {
    id: "yapi-market",
    label: "Yapı Market",
    kicker: "Turhal Yapı Market",
    title: ["Şantiyenin malzemesi", "bizim rafımızda"],
    description:
      "Çimento, boya, mantolama, çatı ve nalbur. Listenizi getirin, Turhal reyonundan yükleyip gönderelim.",
    image: "/hero/market.jpg",
    alt: "Yapı malzemesi deposu: paletli çimento torbaları, EPS levhalar, taş yünü, boya kovaları ve kiremit rafları",
    mobileFocus: "78% 50%",
    cta: { label: "Ürünleri İncele", href: "/yapi-malzemeleri" },
  },
  {
    id: "orman-urunleri",
    label: "Orman Ürünleri",
    kicker: "Kereste · OSB · Plywood",
    title: ["Kalıplık keresteden", "OSB levhaya"],
    description:
      "Çam ve kavak kereste, OSB, plywood ve lambri. Çatı, kalıp ve tadilat için stoklu levha ve ölçüye kesim.",
    image: "/hero/orman.jpg",
    alt: "Kereste deposu: sundurma altında istiflenmiş çam kereste, kalas ve OSB levhalar",
    mobileFocus: "68% 50%",
    cta: { label: "Orman Ürünleri", href: "/orman-urunleri" },
  },
  {
    id: "anahtar-teslim",
    label: "Anahtar Teslim",
    kicker: "Malzeme + Uygulama",
    title: ["Malzemesi bizden,", "işçiliği bizden"],
    description:
      "Mantolamadan cepheye, iç kapıdan teslimata. Malzemeyi satan ekip, binayı da anahtarıyla teslim ediyor.",
    image: "/hero/teslim.jpg",
    alt: "Akşam ışığında tamamlanmış, mantolu beyaz cepheli ve ahşap görünümlü kaplamalı konut binası",
    mobileFocus: "74% 50%",
    cta: { label: "Teklif Al", href: "/teklif-al" },
  },
];

/** Her karede kalma süresi (ms). İlerleme çubuğu bu süreyle senkron çalışır. */
export const HOME_HERO_INTERVAL = 7000;
