import type { Metadata } from "next";
import Script from "next/script";
import { EB_Garamond, JetBrains_Mono, Manrope } from "next/font/google";
import "./globals.css";

import { Suspense } from "react";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { GoogleAnalyticsTracker } from "@/components/analytics/google-analytics";
import { ClientGuards } from "@/components/layout/client-guards";
import { SmoothScroll } from "@/components/ui/smooth-scroll";
import { getRequestLocale } from "@/lib/locale-server";
import { DEFAULT_OG_IMAGE, SITE_URL } from "@/lib/seo";
import { LocaleProvider } from "@/components/ui/locale-link";

// Greek is the primary language of this site, so every face here must ship a
// Greek subset. Sora and Cormorant Garamond do not have one at all — they were
// silently falling back to the OS sans for every Greek glyph on the site.
//
// `subsets` only chooses what is PRELOADED. The other ranges (greek-ext, with the
// polytonic marks of the old newspaper transcriptions) are still in the CSS and
// load when a page uses them.
const manrope = Manrope({
  subsets: ["latin", "greek"],
  variable: "--font-manrope",
  display: "swap",
});

const garamond = EB_Garamond({
  weight: ["400", "500"],
  style: ["normal", "italic"],
  subsets: ["latin", "greek"],
  variable: "--font-garamond",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  weight: ["400", "500"],
  subsets: ["latin", "greek"],
  variable: "--font-jetbrains",
  display: "swap",
  // Small labels only: not worth competing with the text faces for bandwidth.
  preload: false,
});

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();
  const description =
    locale === "en"
      ? "Folklore, myths and haunted stories from every corner of Greece."
      : "Λαογραφία, μύθοι και στοιχειωμένες ιστορίες από κάθε γωνιά της Ελλάδας.";

  return {
    metadataBase: new URL(SITE_URL),
    title: { default: "haunted.gr", template: "%s | haunted.gr" },
    description,
    // Large image previews in Search, Discover and Images; full snippets.
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    // Only for pages without their own; those use pageMetadata() (lib/seo.ts).
    openGraph: {
      type: "website",
      siteName: "haunted.gr",
      title: "haunted.gr",
      description,
      images: [DEFAULT_OG_IMAGE],
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getRequestLocale();

  return (
    <html lang={locale} data-scroll-behavior="smooth">
      <body className={`${manrope.variable} ${garamond.variable} ${jetbrains.variable} antialiased`}>

          <Script
            src="https://www.googletagmanager.com/gtag/js?id=G-FXJ30XVLMD"
            strategy="lazyOnload"
          />
          <Script id="ga-gtag" strategy="lazyOnload">
            {`
window.dataLayer = window.dataLayer || [];
function gtag(){window.dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-FXJ30XVLMD', {
  page_path: window.location.pathname
});
            `}
          </Script>
          <ClientGuards />
          <Suspense fallback={null}>
            <GoogleAnalyticsTracker />
          </Suspense>
          {/* Atmosphere. Fixed behind everything, so content reads as
              travelling across a static plate rather than as cards on flat
              black. */}
          <div className="plate-grid" aria-hidden="true" />
          <div className="plate-horizon" aria-hidden="true" />

          <LocaleProvider locale={locale}>
          <SmoothScroll>
            <div className="relative z-[1] flex min-h-screen flex-col">
              <Header initialLocale={locale} />
              <main className="flex-1 pt-[var(--masthead-h)]">{children}</main>
              <Footer locale={locale} />
            </div>
          </SmoothScroll>
          </LocaleProvider>
      </body>
    </html>
  );
}
