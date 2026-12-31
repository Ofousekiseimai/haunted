import type { ArticleSource } from "@/components/article/article-sources";
import type { Article } from "@/lib/content";
import type { Locale } from "@/lib/locale";
import { SITE_URL, absoluteUrl, getArticleDates } from "@/lib/seo";

const WEBSITE_ID = `${SITE_URL}/#website`;
const ORGANIZATION_ID = `${SITE_URL}/#organization`;

type JsonValue = Record<string, unknown> | Record<string, unknown>[];

/** Renders one JSON-LD block. `<` is escaped so text can never close the tag. */
export function JsonLd({ data }: { data: JsonValue }) {
  return (
    <script
      type="application/ld+json"
      suppressHydrationWarning
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

/** WebSite + Organization for the home page; other pages refer to them by @id. */
export function siteJsonLd(description: string) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: SITE_URL,
        name: "haunted.gr",
        description,
        inLanguage: ["el", "en"],
        publisher: { "@id": ORGANIZATION_ID },
      },
      {
        "@type": "Organization",
        "@id": ORGANIZATION_ID,
        name: "haunted.gr",
        alternateName: "Haunted Greece",
        url: SITE_URL,
        logo: absoluteUrl("/haunted-logo.webp"),
        description,
        publishingPrinciples: absoluteUrl("/about-us"),
        knowsAbout: [
          "Ελληνική λαογραφία",
          "Βρυκόλακες",
          "Νεράιδες",
          "Στοιχειά",
          "Καλικάντζαροι",
          "Εταιρεία Ψυχικών Ερευνών",
          "Άγγελος Τανάγρας",
          "Greek folklore",
          "Greek vampires (vrykolakas)",
          "Greek Society for Psychical Research",
          "Paranormal phenomena in Greece",
        ],
        sameAs: ["https://www.instagram.com/haunted.gr/"],
      },
    ],
  };
}

type Crumb = { name: string; path: string };

function breadcrumbList(url: string, crumbs: Crumb[], locale: Locale) {
  return {
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumb`,
    itemListElement: [
      { name: locale === "en" ? "Home" : "Αρχική", path: "/" },
      ...crumbs,
    ].map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path, locale),
    })),
  };
}

type ListEntry = { name: string; path: string; image?: string };

/**
 * A collection page (a section or a subcategory): CollectionPage with the
 * listed pages as an ItemList, plus the breadcrumb trail.
 */
export function collectionJsonLd({
  path,
  locale,
  name,
  description,
  crumbs,
  items,
}: {
  path: string;
  locale: Locale;
  name: string;
  description?: string;
  crumbs: Crumb[];
  items: ListEntry[];
}) {
  const url = absoluteUrl(path, locale);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${url}#page`,
        url,
        name,
        description,
        inLanguage: locale,
        isPartOf: { "@id": WEBSITE_ID },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: items.length,
          itemListElement: items.map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            url: absoluteUrl(item.path, locale),
            name: item.name,
            ...(item.image ? { image: absoluteUrl(item.image) } : {}),
          })),
        },
      },
      breadcrumbList(url, crumbs, locale),
    ],
  };
}

/** A page about one person. */
export function profileJsonLd({
  path,
  locale,
  title,
  description,
  person,
}: {
  path: string;
  locale: Locale;
  title: string;
  description: string;
  person: { name: string; alternateName: string[]; jobTitle: string };
}) {
  const url = absoluteUrl(path, locale);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${url}#page`,
        url,
        name: title,
        description,
        inLanguage: locale,
        isPartOf: { "@id": WEBSITE_ID },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        mainEntity: { "@type": "Person", "@id": `${url}#person`, ...person },
      },
      breadcrumbList(url, [
        {
          name:
            locale === "en" ? "Greek Society for Psychical Research" : "Εταιρεία Ψυχικών Ερευνών",
          path: "/etaireia-psychikon-ereynon",
        },
        { name: person.name, path },
      ], locale),
    ],
  };
}

function text(value: unknown) {
  return typeof value === "string" && value.trim() ? value.trim() : undefined;
}

function year(value: unknown) {
  return String(value ?? "").match(/\b(1[5-9]\d{2}|20\d{2})\b/)?.[1];
}

/** The book, journal or newspaper a record was transcribed from. */
function citation(source: ArticleSource) {
  if (typeof source === "string") {
    return text(source);
  }
  if (!source) {
    return undefined;
  }
  const name = [...new Set([text(source.name), text(source.title)])].filter(Boolean).join(" – ");
  if (!name) {
    return undefined;
  }
  return {
    "@type": "CreativeWork",
    name,
    author: text(source.author) ? { "@type": "Person", name: text(source.author) } : undefined,
    datePublished: text(source.date) ?? year(source.year),
    pagination: text(source.pages) ?? text(source.page),
  };
}

/**
 * One record. The site publishes it; the collector or newspaper it comes from
 * is its source. The stored seo.structuredData blocks mixed the two up: they
 * gave the source's date (e.g. "1875") as the page's publication date and its
 * author as the author of the page.
 */
export function articleJsonLd({
  category,
  subcategory,
  article,
  sources,
  locale,
}: {
  category: { slug: string; name: string };
  subcategory: { slug: string; name: string };
  article: Article;
  sources: ArticleSource[];
  locale: Locale;
}) {
  const collectionPath = `/${category.slug}/${subcategory.slug}`;
  const path = `${collectionPath}/${article.slug}`;
  const url = absoluteUrl(path, locale);
  const dates = getArticleDates(category.slug, subcategory.slug, article.id, locale);
  const area = text(article.mainArea);
  const latitude = Number(article.lat ?? NaN);
  const longitude = Number(article.lng ?? NaN);
  const citations = sources.map(citation).filter(Boolean);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        url,
        mainEntityOfPage: url,
        headline: article.title.trim(),
        description: article.seo?.metaDescription ?? article.excerpt,
        image: article.image?.src ? absoluteUrl(article.image.src) : undefined,
        inLanguage: locale,
        articleSection: subcategory.name,
        translationOfWork:
          locale === "en" ? { "@id": `${absoluteUrl(path)}#article` } : undefined,
        datePublished: dates.published,
        dateModified: dates.modified,
        author: { "@type": "Organization", name: "haunted.gr", url: absoluteUrl("/about-us") },
        publisher: {
          "@type": "Organization",
          "@id": ORGANIZATION_ID,
          name: "haunted.gr",
          url: SITE_URL,
          logo: { "@type": "ImageObject", url: absoluteUrl("/haunted-logo.webp") },
        },
        isPartOf: { "@id": `${absoluteUrl(collectionPath, locale)}#page` },
        citation: citations.length ? citations : undefined,
        contentLocation: area
          ? {
              "@type": "Place",
              name: area,
              geo:
                Number.isFinite(latitude) && Number.isFinite(longitude)
                  ? { "@type": "GeoCoordinates", latitude, longitude }
                  : undefined,
            }
          : undefined,
      },
      breadcrumbList(url, [
        { name: category.name, path: `/${category.slug}` },
        { name: subcategory.name, path: collectionPath },
        { name: article.title.trim(), path },
      ], locale),
    ],
  };
}
