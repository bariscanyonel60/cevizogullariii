import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, MessageCircle, Phone, FileText } from "lucide-react";
import { PageHero } from "@/components/organisms/shared/PageHero";
import { QuoteForm } from "@/components/organisms/shared/QuoteForm";
import { Button } from "@/components/atoms/Button";
import { JsonLd } from "@/components/atoms/JsonLd";
import { HomeFaqSection } from "@/components/organisms/home/HomeFaqSection";
import { ProcessSection } from "@/components/organisms/home/ProcessSection";
import { getSiteCards } from "@/lib/cms-store";
import { QUOTE_FAQS } from "@/data/page-faqs";
import { SITE, whatsappUrl } from "@/lib/constants";
import { breadcrumbJsonLd, buildMetadata, faqJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Teklif Al · Boya Mantolama Kereste Fiyat",
  description:
    "Boya, yalıtım, kereste, OSB veya şantiye listesi için hızlı teklif. Form veya WhatsApp ile Cevizoğulları Turhal.",
  path: "/teklif-al",
  keywords: [
    "Tokat yapı malzemesi teklif",
    "Turhal mantolama fiyat",
    "Tokat kereste teklif",
  ],
});

const trust = [
  "Aynı gün dönüş hedefi",
  "Stok ve fiyat şeffaflığı",
  "Tokat / Turhal hızlı tedarik",
];

export const revalidate = 60;

export default async function QuotePage() {
  const processSteps = (await getSiteCards("process")).map((item, index) => ({
    step: item.step || String(index + 1).padStart(2, "0"),
    title: item.title,
    description: item.description,
  }));

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Ana Sayfa", path: "/" },
            { name: "Teklif Al", path: "/teklif-al" },
          ]),
          faqJsonLd(QUOTE_FAQS),
        ]}
      />
      <PageHero
        eyebrow="Aynı gün dönüş"
        icon={FileText}
        title="Teklif Al"
        description="İhtiyacınızı yazın; e-posta veya WhatsApp üzerinden size özel dönüş yapalım."
        crumbs={[
          { label: "Ana Sayfa", href: "/" },
          { label: "Teklif Al" },
        ]}
      />
      <section className="container-wide grid gap-10 py-12 md:py-16 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-6">
          <div className="rounded-3xl bg-forest-800 p-6 text-white md:p-8">
            <h2 className="font-display text-2xl font-semibold">Hızlı kanal</h2>
            <p className="mt-3 text-sm text-white/70">
              Formu doldurun veya doğrudan arayın / WhatsApp yazın.
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <Button asChild variant="gold">
                <a href={SITE.phoneHref}>
                  <Phone className="size-4" />
                  {SITE.phone}
                </a>
              </Button>
              <Button asChild variant="outline">
                <Link
                  href={whatsappUrl("Merhaba, teklif almak istiyorum.")}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="size-4" />
                  WhatsApp Teklif
                </Link>
              </Button>
            </div>
          </div>
          <ul className="space-y-3">
            {trust.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-sm"
              >
                <CheckCircle2 className="size-5 text-forest-700" />
                <span className="text-sm font-medium text-ink-700">{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <QuoteForm />
      </section>
      {processSteps.length > 0 && <ProcessSection steps={processSteps} />}
      <HomeFaqSection
        faqs={QUOTE_FAQS}
        title="Teklif süreci hakkında"
        description="Dönüş süresi, ücret ve gerekli bilgiler — kısaca."
      />
    </>
  );
}
