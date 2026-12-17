import type { Metadata } from "next";
import { Fraunces, Manrope, JetBrains_Mono } from "next/font/google";
import { JsonLd } from "@/components/atoms/JsonLd";
import { SiteShell } from "@/components/organisms/layout/SiteShell";
import { SITE } from "@/lib/constants";
import { getNavCms } from "@/lib/cms-store";
import { buildMetadata, organizationJsonLd } from "@/lib/seo";
import "./globals.css";
import { cn } from "@/lib/utils";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

/** Başlık: Fraunces (sıcak, doğal serif) · Gövde: Manrope (okunaklı grotesk) */
const bodyFont = Manrope({
  subsets: ["latin", "latin-ext"],
  variable: "--font-body-face",
  display: "swap",
});

const headingFont = Fraunces({
  subsets: ["latin", "latin-ext"],
  variable: "--font-heading-face",
  display: "swap",
  axes: ["opsz", "SOFT"],
});

export const metadata: Metadata = {
  ...buildMetadata({
    title: SITE.name,
    description: SITE.description,
    path: "/",
    keywords: [...SITE.seoKeywords],
  }),
  title: {
    default: SITE.name,
    template: `%s | ${SITE.shortName}`,
  },
  icons: {
    icon: "/favicon.png",
    apple: "/favicon.png",
  },
  verification: {
    google: "t2_O1WqVzvtKqppaodu8gGoyO8Zobwt2GeX8Qbb7ZJ8",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = organizationJsonLd();
  const nav = await getNavCms();

  return (
    <html
      lang="tr"
      suppressHydrationWarning
      className={cn(
        "h-full",
        bodyFont.variable,
        headingFont.variable,
        jetbrainsMono.variable,
      )}
    >
      <head>
        {/* Açılış animasyonu aynı oturumda ikinci kez oynamasın (boyamadan önce). */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(sessionStorage.getItem("cvz-intro-seen"))document.documentElement.dataset.intro="seen"}catch(e){}`,
          }}
        />
        <link rel="preconnect" href="https://res.cloudinary.com" />
        <link rel="dns-prefetch" href="https://res.cloudinary.com" />
      </head>
      <body className="min-h-full flex flex-col antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-forest-900 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          İçeriğe geç
        </a>
        <JsonLd data={jsonLd} />
        <SiteShell nav={nav}>{children}</SiteShell>
      </body>
    </html>
  );
}
