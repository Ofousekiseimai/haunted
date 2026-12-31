import type { MetadataRoute } from "next";

import { getAllSubcategories } from "@/lib/content";
import { GUIDES_UPDATED, getArticleDates } from "@/lib/seo";

const BASE_URL = "https://haunted.gr";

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
  { path: "/vivlia", priority: 0.4 },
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

function toAbsoluteUrl(pathname: string) {
  if (!pathname) {
    return BASE_URL;
  }

  if (pathname.startsWith("http://") || pathname.startsWith("https://")) {
    return pathname;
  }

  const normalized = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return `${BASE_URL}${normalized.replace(/\/{2,}/g, "/")}`;
}

// <lastmod> is when the text last changed, from the git history (lib/seo.ts).
// The old value was the time of the request or of the last deploy, the same for
// every page, which teaches search engines to ignore it.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const items: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: toAbsoluteUrl(route.path),
    priority: route.priority,
    changeFrequency: route.changeFrequency,
  }));

  for (const categoryKey of CATEGORY_KEYS) {
    const subcategories = await getAllSubcategories(categoryKey);

    for (const subcategory of subcategories) {
      const collectionPath = `/${categoryKey}/${subcategory.subcategorySlug}`;
      const articles = subcategory.articles
        .filter((article) => article.slug)
        .map((article) => ({
          article,
          modified: getArticleDates(categoryKey, subcategory.subcategorySlug, article.id).modified,
        }));

      items.push({
        url: toAbsoluteUrl(collectionPath),
        lastModified: articles.reduce(
          (latest, { modified }) => (modified && modified > latest ? modified : latest),
          GUIDES_UPDATED,
        ),
        priority: 0.9,
      });

      for (const { article, modified } of articles) {
        items.push({
          url: toAbsoluteUrl(`${collectionPath}/${article.slug}`),
          lastModified: modified,
          priority: 0.7,
          images: article.image?.src ? [toAbsoluteUrl(article.image.src)] : undefined,
        });
      }
    }
  }

  return items;
}
