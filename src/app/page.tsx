import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { HeroSection } from "@/components/organisms/home/HeroSection";
import { MaterialsMarquee } from "@/components/organisms/home/MaterialsMarquee";
import { BuildJourneySection } from "@/components/organisms/home/BuildJourneySection";
import { WhyUsSection } from "@/components/organisms/home/WhyUsSection";
import { ServicesSection } from "@/components/organisms/home/ServicesSection";
import { FeaturedProducts } from "@/components/organisms/home/FeaturedProducts";
import { FeaturedProjects } from "@/components/organisms/home/FeaturedProjects";
import { BrandsMarquee } from "@/components/organisms/home/BrandsMarquee";
import { HomeLocalSeoSection } from "@/components/organisms/home/HomeLocalSeoSection";
import { HomeFaqSection } from "@/components/organisms/home/HomeFaqSection";
import { BlogPreview } from "@/components/organisms/home/BlogPreview";
import { ContactCta } from "@/components/organisms/home/ContactCta";
import { StatsSection } from "@/components/organisms/home/StatsSection";
import { getCmsSnapshot, getFeaturedProjects } from "@/lib/cms-store";
import { JsonLd } from "@/components/atoms/JsonLd";
import {
  buildMetadata,
  faqJsonLd,
  HOME_SEO,
  serviceJsonLd,
  websiteJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: HOME_SEO.title,
  description: HOME_SEO.description,
  path: "/",
  image: "/og-default.jpg",
  keywords: [...HOME_SEO.keywords],
});

export const revalidate = 60;

const HOME_FAQ_LIMIT = 5;

const TestimonialsSection = dynamic(
  () =>
    import("@/components/organisms/home/TestimonialsSection").then(
      (m) => m.TestimonialsSection,
    ),
  { ssr: true },
);

export default async function HomePage() {
  const [cms, featuredProjects] = await Promise.all([
    getCmsSnapshot(),
    getFeaturedProjects(),
  ]);
  const homeFaqs = (cms.faqs ?? [])
    .filter((item) => item.page === "home")
    .slice(0, HOME_FAQ_LIMIT);
  const whyUs = (cms.cards ?? []).filter((item) => item.kind === "why_us");
  const services = (cms.cards ?? [])
    .filter((item) => item.kind === "services")
    .map((item) => ({
      title: item.title,
      description: item.description,
      href: item.href || "/teklif-al",
    }));
  const featuredProducts = (cms.products ?? []).filter((item) => item.featured);

  return (
    <>
      <JsonLd
        data={[
          websiteJsonLd(),
          serviceJsonLd(),
          faqJsonLd(homeFaqs),
        ]}
      />

      <HeroSection />
      <StatsSection stats={cms.stats} />
      <MaterialsMarquee />
      <ServicesSection services={services} />
      <BuildJourneySection />
      <FeaturedProducts products={featuredProducts} allProducts={cms.products ?? []} />
      <FeaturedProjects projects={featuredProjects} />
      <WhyUsSection items={whyUs} />
      <BrandsMarquee brands={cms.brands} />
      <TestimonialsSection testimonials={cms.testimonials} />
      <HomeLocalSeoSection />
      <HomeFaqSection faqs={homeFaqs} />
      <BlogPreview posts={cms.posts} />
      <ContactCta />
    </>
  );
}
