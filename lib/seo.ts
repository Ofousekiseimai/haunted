import articleDates from "./article-dates.json";

type ArticleDates = { published?: string; modified?: string };

/** Fallback share image. Next.js replaces the layout's whole `openGraph`
 *  object when a page sets its own, so each page has to name an image. */
export const DEFAULT_OG_IMAGE = {
  url: "/images/og-haunted-greece.png",
  width: 1200,
  height: 630,
  alt: "Haunted Greece",
};

/** Last time the collection guides (lib/collection-guides.ts) were edited. */
export const GUIDES_UPDATED = "2026-12-31";

/** Dates of the page on this site, not of the historical source. */
export function getArticleDates(
  category: string,
  subcategory: string,
  id: string | number,
): ArticleDates {
  return (articleDates as Record<string, ArticleDates>)[`${category}/${subcategory}/${id}`] ?? {};
}
