import { promises as fs } from "fs";
import path from "path";
import { unstable_cache } from "next/cache";

import { ensureSlug } from "./slug";

type JsonValue = string | number | boolean | null | JsonValue[] | { [key: string]: JsonValue };

const DATA_ROOT = path.join(process.cwd(), "public", "data");
const PUBLIC_ROOT = path.join(process.cwd(), "public");
const SITE_BASE_URL = "https://haunted.gr";

export type Locale = "el" | "en";
export const DEFAULT_LOCALE: Locale = "el";

export interface ArticleImage {
  src: string;
  alt?: string;
}

export interface ArticleContentBlock {
  type: string;
  value?: string;
  heading?: string;
  items?: string[];
}

export interface ArticleSeo {
  metaTitle?: string;
  metaDescription?: string;
  canonical?: string;
  keywords?: string[];
  structuredData?: JsonValue;
}

export interface Article {
  id: string;
  title: string;
  slug: string;
  author?: string;
  date?: string;
  excerpt?: string;
  image?: ArticleImage;
  content: ArticleContentBlock[];
  seo?: ArticleSeo;
  [key: string]: JsonValue | ArticleImage | ArticleContentBlock[] | ArticleSeo | undefined;
}

export type SubcategorySeo = ArticleSeo;

export interface SubcategoryData {
  category: string;
  slug: string;
  subcategory: string;
  subcategorySlug: string;
  seo?: SubcategorySeo;
  articles: Article[];
}

async function batchedMap<T, R>(
  items: T[],
  fn: (item: T, index: number) => Promise<R>,
  batchSize = 8,
): Promise<R[]> {
  const results: R[] = [];
  for (let i = 0; i < items.length; i += batchSize) {
    const batch = items.slice(i, i + batchSize);
    const batchResults = await Promise.all(batch.map((item, j) => fn(item, i + j)));
    results.push(...batchResults);
  }
  return results;
}

async function fileExists(filePath: string) {
  try {
    await fs.access(filePath);
    return true;
  } catch {
    return false;
  }
}

async function resolveImageSrc(rawSrc?: string | null) {
  if (!rawSrc || typeof rawSrc !== "string") {
    return null;
  }

  const trimmed = rawSrc.trim();
  if (!trimmed) {
    return null;
  }

  const normalized = trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
  const relativePath = normalized.replace(/^\/+/, "");
  const absolutePath = path.join(PUBLIC_ROOT, relativePath);

  if (await fileExists(absolutePath)) {
    return normalized;
  }

  const parsed = path.parse(relativePath);
  const basePath = path.join(parsed.dir, parsed.name);
  const candidateExts = [".webp", ".jpg", ".jpeg", ".png", ".gif", ".avif"];

  for (const ext of candidateExts) {
    const candidateRelative = `${basePath}${ext}`;
    const candidateAbsolute = path.join(PUBLIC_ROOT, candidateRelative);
    if (await fileExists(candidateAbsolute)) {
      return candidateRelative.startsWith("/") ? candidateRelative : `/${candidateRelative}`;
    }
  }

  try {
    const dirEntries = await fs.readdir(path.join(PUBLIC_ROOT, parsed.dir), { withFileTypes: true });
    const match = dirEntries.find((entry) => entry.isFile() &&
      candidateExts.some((ext) => entry.name.toLowerCase() === `${parsed.name.toLowerCase()}${ext}`));

    if (match) {
      const candidateRelative = path.join(parsed.dir, match.name);
      return candidateRelative.startsWith("/") ? candidateRelative : `/${candidateRelative}`;
    }
  } catch {
    // ignore
  }

  return normalized;
}

async function normalizeArticleImage(image: unknown): Promise<ArticleImage | undefined> {
  if (!image || typeof image !== "object" || typeof (image as { src?: string }).src !== "string") {
    return undefined;
  }

  const src = await resolveImageSrc((image as { src?: string }).src);
  if (!src) {
    return undefined;
  }

  const rawAlt = (image as { alt?: string }).alt;
  // An empty alt marks an image as decorative; these are the article's main
  // picture, so fall through to the title (components use `alt ?? title`).
  const alt = typeof rawAlt === "string" && rawAlt.trim() ? rawAlt : undefined;
  return {
    ...(image as { alt?: string }),
    src,
    alt,
  };
}

export async function readJsonFile<T>(filePath: string): Promise<T | null> {
  try {
    const raw = await fs.readFile(filePath, "utf8");
    return JSON.parse(raw) as T;
  } catch (error) {
    console.warn(`Failed to read JSON file at ${filePath}:`, error);
    return null;
  }
}

async function _getSubcategoryData(
  categoryKey: string,
  subcategorySlug: string,
  locale: Locale = DEFAULT_LOCALE,
): Promise<SubcategoryData | null> {
  // "vrikolakes.en" is a file name, not an address: it served a copy of the page.
  if (subcategorySlug.includes(".")) {
    return null;
  }

  const localeSuffix = locale === "el" ? "" : `.${locale}`;
  const baseDir = path.join(DATA_ROOT, categoryKey);

  const readWithFallback = async (slug: string) => {
    const primary = await readJsonFile<SubcategoryData>(path.join(baseDir, `${slug}${localeSuffix}.json`));
    if (primary) {
      return primary;
    }

    return readJsonFile<SubcategoryData>(path.join(baseDir, `${slug}.json`));
  };

  let data = await readWithFallback(subcategorySlug);

  if (!data) {
    const fallbackSlug = ensureSlug(subcategorySlug, subcategorySlug);
    if (fallbackSlug !== subcategorySlug) {
      data = await readWithFallback(fallbackSlug);
    }
  }

  if (!data) {
    return null;
  }

  const sanitizedSubcategorySlug = ensureSlug(
    data.subcategorySlug ?? subcategorySlug,
    data.subcategory ?? subcategorySlug,
  );

  // The canonical is always the URL the article is actually served at. The
  // stored seo.canonical / data.slug values were often stale (old /arthra/
  // paths, Greek-script slugs) and pointed search engines at 404 pages.
  const canonicalBasePath = `/${categoryKey}/${sanitizedSubcategorySlug}`;
  const fallbackKeywords = data.seo?.keywords;

  // A translation lives at the address of its original (/en/… + the same slug),
  // so the slug comes from the Greek record. A record that was taken out of the
  // Greek file is out of the English one too.
  const original =
    locale === "el"
      ? null
      : await readJsonFile<SubcategoryData>(path.join(baseDir, `${subcategorySlug}.json`));
  const records = (Array.isArray(data.articles) ? data.articles : []).flatMap((article) => {
    if (!original) return [{ article, source: article }];
    const source = original.articles.find((entry) => String(entry.id) === String(article.id));
    return source ? [{ article, source }] : [];
  });

  const articles = records.length
    ? await batchedMap(records, async ({ article, source }, index) => {
        const slug = ensureSlug(
          typeof source.slug === "string" ? source.slug : undefined,
          `${source.title ?? "article"}-${source.id ?? index + 1}`,
        );

        const image = await normalizeArticleImage(article.image);

        const normalizedArticle: Article = {
          ...article,
          slug,
          image,
        };

        return applyArticleSeoDefaults(normalizedArticle, {
          canonicalBasePath,
          fallbackKeywords,
        });
      })
    : [];

  return {
    ...data,
    subcategorySlug: sanitizedSubcategorySlug,
    seo: {
      ...(data.seo ?? {}),
      metaTitle: cleanMetaTitle(data.seo?.metaTitle),
      canonical: `${SITE_BASE_URL}${canonicalBasePath}`,
    },
    articles,
  };
}

const cachedSubcategoryData = unstable_cache(
  (
    categoryKey: string,
    subcategorySlug: string,
    locale: Locale,
    // Unused here, but it makes the arguments, and so the cache key, change.
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    _version: string,
  ) => _getSubcategoryData(categoryKey, subcategorySlug, locale),
  ["subcategory-data"],
  { revalidate: 3600 },
);

/**
 * The cache lives on disk and survives a new build, so without a version in the
 * key a deploy kept serving the old articles for up to an hour.
 */
export async function getSubcategoryData(
  categoryKey: string,
  subcategorySlug: string,
  locale: Locale = DEFAULT_LOCALE,
): Promise<SubcategoryData | null> {
  const base = path.join(DATA_ROOT, categoryKey, subcategorySlug);
  const version = await Promise.all(
    [`${base}.json`, `${base}.${locale}.json`, path.join(process.cwd(), ".next", "BUILD_ID")].map(
      (file) => fs.stat(/*turbopackIgnore: true*/ file).then((stat) => stat.mtimeMs, () => 0),
    ),
  );
  return cachedSubcategoryData(categoryKey, subcategorySlug, locale, version.join("-"));
}

export async function getArticleFromCategory(
  categoryKey: string,
  subcategorySlug: string,
  articleSlug: string,
  locale: Locale = "el",
) {
  const subcategory = await getSubcategoryData(categoryKey, subcategorySlug, locale);
  if (!subcategory) {
    return null;
  }

  const normalizedSlug = ensureSlug(articleSlug, articleSlug);
  const article = subcategory.articles.find((entry) => ensureSlug(entry.slug) === normalizedSlug);
  if (!article) {
    return null;
  }

  return { subcategory, article };
}

export async function getAllSubcategories(categoryKey: string, locale: Locale = "el") {
  try {
    const dir = path.join(DATA_ROOT, categoryKey);
    const files = (await fs.readdir(dir)).filter((file) => file.endsWith(".json") && file !== "index.json");

    // Group by base slug so we can pick the locale-specific file when available.
    const grouped = new Map<string, { base?: string; locales: Record<string, string> }>();

    for (const file of files) {
      const localeMatch = file.match(/\.([a-z]{2})\.json$/i);
      const fileLocale = localeMatch?.[1];
      const baseSlug = localeMatch
        ? file.replace(new RegExp(`\\.${fileLocale}\\.json$`, "i"), "")
        : file.replace(/\.json$/, "");

      const entry = grouped.get(baseSlug) ?? { locales: {} };
      if (fileLocale) {
        entry.locales[fileLocale] = file;
      } else {
        entry.base = file;
      }
      grouped.set(baseSlug, entry);
    }

    const selectedFiles: string[] = [];
    grouped.forEach((value) => {
      if (locale !== DEFAULT_LOCALE && value.locales[locale]) {
        selectedFiles.push(value.locales[locale]);
        return;
      }

      if (value.base) {
        selectedFiles.push(value.base);
        return;
      }

      // As a last resort, if no base file exists, fall back to any locale-specific file that matches.
      if (value.locales[DEFAULT_LOCALE]) {
        selectedFiles.push(value.locales[DEFAULT_LOCALE]);
      } else if (locale !== DEFAULT_LOCALE && value.locales[locale]) {
        selectedFiles.push(value.locales[locale]);
      }
    });

    const entries = await Promise.all(
      selectedFiles.map(async (file) => {
        const fileSlug = file.replace(/(\.[a-z]{2})?\.json$/, "");
        const entry = await getSubcategoryData(categoryKey, fileSlug, locale);
        return {
          entry,
          fileSlug,
        };
      }),
    );

    return entries
      .filter(
        (item): item is { entry: SubcategoryData; fileSlug: string } =>
          item.entry !== null &&
          Array.isArray(item.entry.articles) &&
          item.entry.articles.length > 0,
      )
      .map(({ entry }) => entry);
  } catch (error) {
    console.warn(`Failed to enumerate subcategories for ${categoryKey}:`, error);
    return [];
  }
}

export async function getAllArticleParamsForCategory(categoryKey: string, locale: Locale = "el") {
  const subcategories = await getAllSubcategories(categoryKey, locale);
  const params: Array<{ subcategory: string; slug: string }> = [];

  subcategories.forEach((subcategory) => {
    subcategory.articles.forEach((article) => {
      params.push({
        subcategory: subcategory.subcategorySlug ?? subcategory.slug,
        slug: article.slug,
      });
    });
  });

  return params;
}

// Stored titles mostly end in "| haunted.gr"; the root layout's title template
// adds the site name again, which gave "… | haunted.gr | haunted.gr".
export function cleanMetaTitle(title: string | undefined): string | undefined {
  if (typeof title !== "string") {
    return title;
  }
  let stripped = title.replace(/(\s*\|\s*haunted\.gr\s*)+$/i, "").trim();
  // "… | Βρυκόλακες" repeats the collection; drop it when it pushes the title
  // past what a result page shows.
  while (stripped.length > 50 && stripped.includes("|")) {
    stripped = stripped.slice(0, stripped.lastIndexOf("|")).trim();
  }
  if (!stripped) {
    return undefined;
  }
  return stripped.charAt(0).toLocaleUpperCase("el") + stripped.slice(1);
}

function buildArticleCanonicalUrl(basePath: string, articleSlug: string) {
  const normalizedSlug = trimSlashes(articleSlug);
  if (!normalizedSlug) {
    return basePath.startsWith("http") ? basePath : `${SITE_BASE_URL}${basePath}`;
  }

  if (basePath.startsWith("http://") || basePath.startsWith("https://")) {
    const prefix = basePath.replace(/\/+$/, "");
    return `${prefix}/${normalizedSlug}`;
  }

  const cleanedBase = basePath ? basePath.replace(/\/+$/, "") : "";
  const normalizedBase = cleanedBase.startsWith("/") ? cleanedBase : `/${trimSlashes(cleanedBase)}`;
  const relativePath = normalizedBase === "/" ? `/${normalizedSlug}` : `${normalizedBase}/${normalizedSlug}`;
  return `${SITE_BASE_URL}${relativePath}`;
}

function trimSlashes(value: string) {
  return value.replace(/^\/+|\/+$/g, "");
}

function normalizeKeywordsList(keywords?: JsonValue) {
  if (!Array.isArray(keywords)) {
    return [];
  }

  const seen = new Set<string>();
  const normalized: string[] = [];

  keywords.forEach((keyword) => {
    if (typeof keyword !== "string") {
      return;
    }
    const trimmed = keyword.trim();
    if (!trimmed || seen.has(trimmed)) {
      return;
    }
    seen.add(trimmed);
    normalized.push(trimmed);
  });

  return normalized;
}

function applyArticleSeoDefaults(
  article: Article,
  options: { canonicalBasePath: string; fallbackKeywords?: JsonValue },
) {
  const rawSeo = article.seo;
  const normalizedSeo: ArticleSeo = rawSeo ? { ...rawSeo } : {};
  let changed = false;

  const cleanedTitle = cleanMetaTitle(normalizedSeo.metaTitle);
  if (cleanedTitle !== normalizedSeo.metaTitle) {
    normalizedSeo.metaTitle = cleanedTitle;
    changed = true;
  }

  const canonical = buildArticleCanonicalUrl(options.canonicalBasePath, article.slug);
  if (normalizedSeo.canonical !== canonical) {
    normalizedSeo.canonical = canonical;
    changed = true;
  }

  const articleKeywords = normalizeKeywordsList(normalizedSeo.keywords);
  const fallbackKeywords = normalizeKeywordsList(options.fallbackKeywords);

  if (articleKeywords.length > 0) {
    if (
      !normalizedSeo.keywords ||
      normalizedSeo.keywords.length !== articleKeywords.length ||
      normalizedSeo.keywords.some((value, index) => value !== articleKeywords[index])
    ) {
      normalizedSeo.keywords = articleKeywords;
      changed = true;
    }
  } else if (fallbackKeywords.length > 0) {
    normalizedSeo.keywords = fallbackKeywords;
    changed = true;
  } else if (normalizedSeo.keywords) {
    delete normalizedSeo.keywords;
    changed = true;
  }

  if (!changed) {
    return article;
  }

  return {
    ...article,
    seo: normalizedSeo,
  };
}

/** Whether a record has an English version, and so an /en address. */
export async function isTranslated(
  categoryKey: string,
  subcategorySlug: string,
  id: string | number,
) {
  const english = await getSubcategoryData(categoryKey, subcategorySlug, "en");
  return Boolean(english?.articles.some((article) => String(article.id) === String(id)));
}
