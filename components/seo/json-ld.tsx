const SITE_URL = "https://haunted.gr";
const WEBSITE_ID = `${SITE_URL}/#website`;
const ORGANIZATION_ID = `${SITE_URL}/#organization`;

type JsonValue = Record<string, unknown> | Record<string, unknown>[];

function absolute(path: string) {
  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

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
        url: SITE_URL,
        logo: absolute("/haunted-logo.webp"),
        sameAs: ["https://www.instagram.com/haunted.gr/"],
      },
    ],
  };
}

type Crumb = { name: string; path: string };
type ListEntry = { name: string; path: string; image?: string };

/**
 * A collection page (a section or a subcategory): CollectionPage with the
 * listed pages as an ItemList, plus the breadcrumb trail.
 */
export function collectionJsonLd({
  path,
  name,
  description,
  crumbs,
  items,
}: {
  path: string;
  name: string;
  description?: string;
  crumbs: Crumb[];
  items: ListEntry[];
}) {
  const url = absolute(path);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${url}#page`,
        url,
        name,
        description,
        inLanguage: "el",
        isPartOf: { "@id": WEBSITE_ID },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: items.length,
          itemListElement: items.map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            url: absolute(item.path),
            name: item.name,
            ...(item.image ? { image: absolute(item.image) } : {}),
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [{ name: "Αρχική", path: "/" }, ...crumbs].map((crumb, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: crumb.name,
          item: absolute(crumb.path),
        })),
      },
    ],
  };
}
