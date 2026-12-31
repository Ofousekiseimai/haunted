import type { MetadataRoute } from "next";

import { getAllChronologiaSubcategories } from "@/lib/chronologia";
import { getAllSubcategories } from "@/lib/content";
import type { Locale } from "@/lib/locale";
import { GUIDES_UPDATED, absoluteUrl, getArticleDates, languageAlternates } from "@/lib/seo";

type StaticRoute = {
  path: string;
  priority?: number;
  changeFrequency?: MetadataRoute.Sitemap[number]["changeFrequency"];
};

const STATIC_ROUTES: StaticRoute[] = [
  { path: "/", priority: 1 },
  { path: "/laografia", priority: 0.9 },
  { path: "/etaireia-psychikon-ereynon", priority: 0.9 },
  { path: "/efimerides", priority: 0.9 },
  { path: "/aggelos-tanagras", priority: 0.8 },
  { path: "/chronologia", priority: 0.6 },
  { path: "/chartis-efimerides", priority: 0.6 },
  { path: "/chartis-laografia", priority: 0.6 },
  { path: "/about-us", priority: 0.5 },
  { path: "/terms", priority: 0.3 },
  { path: "/privacy", priority: 0.3 },
];

const CATEGORY_KEYS = [
  "laografia",
  "efimerides",
  "etaireia-psychikon-ereynon",
] as const;

const LOCALES: Locale[] = ["el", "en"];

/** One entry per language, each naming both (hreflang). */
function entries(
  path: string,
  locales: Locale[],
  fields: (locale: Locale) => Partial<MetadataRoute.Sitemap[number]>,
): MetadataRoute.Sitemap {
  return locales.map((locale) => ({
    url: absoluteUrl(path, locale),
    alternates: locales.length > 1 ? { languages: languageAlternates(path) } : undefined,
    ...fields(locale),
  }));
}

// <lastmod> is when the text last changed, from the git history (lib/seo.ts).
// The old value was the time of the request or of the last deploy, the same for
// every page, which teaches search engines to ignore it.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const items: MetadataRoute.Sitemap = STATIC_ROUTES.flatMap((route) =>
    entries(route.path, LOCALES, () => ({
      priority: route.priority,
      changeFrequency: route.changeFrequency,
    })),
  );

  for (const timeline of await getAllChronologiaSubcategories()) {
    items.push(...entries(`/chronologia/${timeline.slug}`, LOCALES, () => ({ priority: 0.5 })));
  }

  for (const categoryKey of CATEGORY_KEYS) {
    const [subcategories, english] = await Promise.all([
      getAllSubcategories(categoryKey),
      getAllSubcategories(categoryKey, "en"),
    ]);

    for (const subcategory of subcategories) {
      const slug = subcategory.subcategorySlug;
      const collectionPath = `/${categoryKey}/${slug}`;
      const translated = new Set(
        english
          .find((entry) => entry.subcategorySlug === slug)
          ?.articles.map((article) => String(article.id)),
      );
      const articles = subcategory.articles.filter((article) => article.slug);
      const modified = (id: string | number, locale: Locale) =>
        getArticleDates(categoryKey, slug, id, locale).modified;

      items.push(
        ...entries(collectionPath, LOCALES, (locale) => ({
          lastModified: articles.reduce((latest, article) => {
            const date = modified(article.id, locale);
            return date && date > latest ? date : latest;
          }, GUIDES_UPDATED),
          priority: 0.9,
        })),
      );

      for (const article of articles) {
        items.push(
          ...entries(
            `${collectionPath}/${article.slug}`,
            translated.has(String(article.id)) ? LOCALES : ["el"],
            (locale) => ({
              lastModified: modified(article.id, locale),
              priority: 0.7,
              images: article.image?.src ? [absoluteUrl(article.image.src)] : undefined,
            }),
          ),
        );
      }
    }
  }

  return items;
}
