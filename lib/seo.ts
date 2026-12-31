import type { Metadata } from "next";

import articleDates from "./article-dates.json";
import { localizePath, type Locale } from "./locale";

export const SITE_URL = "https://haunted.gr";

type ArticleDates = { published?: string; modified?: string };

/** Fallback share image. Next.js replaces the layout's whole `openGraph`
 *  object when a page sets its own, so each page has to name an image. */
export const DEFAULT_OG_IMAGE = {
  url: "/images/og-haunted-greece.png",
  width: 1200,
  height: 630,
  alt: "Haunted Greece",
};

/** Last time the collection guides (lib/collection-guides*.ts) were edited. */
export const GUIDES_UPDATED = "2026-12-31";

/** Dates of the page on this site, not of the historical source. */
export function getArticleDates(
  category: string,
  subcategory: string,
  id: string | number,
  locale: Locale = "el",
): ArticleDates {
  const key = `${category}/${subcategory}/${id}`;
  return (articleDates as Record<string, ArticleDates>)[locale === "en" ? `en/${key}` : key] ?? {};
}

export function absoluteUrl(path: string, locale: Locale = "el") {
  if (/^https?:\/\//.test(path)) {
    return path;
  }
  const localized = localizePath(path.startsWith("/") ? path : `/${path}`, locale);
  return localized === "/" ? SITE_URL : `${SITE_URL}${localized}`;
}

/** hreflang pairs. x-default is English: it is for readers of neither language. */
export function languageAlternates(path: string) {
  return {
    el: absoluteUrl(path, "el"),
    en: absoluteUrl(path, "en"),
    "x-default": absoluteUrl(path, "en"),
  };
}

type PageMetadataInput = {
  /** Address without a language, e.g. /laografia/vrikolakes. */
  path: string;
  locale: Locale;
  title: string;
  description?: string;
  /** Use the title as it is, without "| haunted.gr". */
  absoluteTitle?: boolean;
  type?: "website" | "article";
  image?: string;
  keywords?: Metadata["keywords"];
  /** False when the page exists in one language only. */
  translated?: boolean;
  other?: Metadata["other"];
};

/** Title, canonical, hreflang and share tags, the same way on every page. */
export function pageMetadata({
  path,
  locale,
  title,
  description,
  absoluteTitle,
  type = "website",
  image,
  keywords,
  translated = true,
  other,
}: PageMetadataInput): Metadata {
  const url = absoluteUrl(path, locale);
  const images = [image ? { url: absoluteUrl(image) } : DEFAULT_OG_IMAGE];

  return {
    // Result pages cut titles at about 60 characters and show the site name on
    // their own, so a long title goes without "| haunted.gr".
    title: absoluteTitle || title.length > 60 ? { absolute: title } : title,
    description,
    keywords,
    alternates: {
      canonical: url,
      languages: translated ? languageAlternates(path) : undefined,
    },
    openGraph: {
      type,
      siteName: "haunted.gr",
      title,
      description,
      url,
      locale: locale === "en" ? "en_US" : "el_GR",
      alternateLocale: translated ? (locale === "en" ? "el_GR" : "en_US") : undefined,
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
    other,
  };
}
