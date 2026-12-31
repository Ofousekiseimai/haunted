import type { Metadata } from "next";

import { ArticleView } from "@/components/article/article-view";
import { notFound } from "next/navigation";

import { JsonLd, articleJsonLd } from "@/components/seo/json-ld";
import { DEFAULT_OG_IMAGE } from "@/lib/seo";
import { LocationDetails } from "@/components/article/location-details";
import { LinkedArticles } from "@/components/article/linked-articles";
import { RelatedArticles } from "@/components/article/related-articles";
import { SameAreaArticles } from "@/components/article/same-area-articles";
import { RandomArticles } from "@/components/article/random-articles";
import { ArticleSources, type ArticleSource } from "@/components/article/article-sources";
import {
  getAllEfimeridesArticleParams,
  getEfimeridesArticle,
} from "@/lib/efimerides";
import { getRequestLocale } from "@/lib/locale-server";

const SITE_BASE_URL = "https://haunted.gr";

type PageParams = {
  subcategory: string;
  slug: string;
};

type PageProps = {
  params: Promise<PageParams>;
};

function toAbsoluteUrl(url?: string | null) {
  if (!url) {
    return undefined;
  }

  const trimmed = url.trim();

  if (trimmed.startsWith("/")) {
    return new URL(trimmed, SITE_BASE_URL).toString();
  }

  if (/^https?:\/\//.test(trimmed)) {
    return trimmed;
  }

  try {
    return new URL(trimmed, SITE_BASE_URL).toString();
  } catch {
    return undefined;
  }
}


export async function generateStaticParams() {
  return getAllEfimeridesArticleParams();
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { subcategory, slug } = await params;
  const locale = await getRequestLocale();
  const data = await getEfimeridesArticle(subcategory, slug, locale);

  if (!data) {
    return {};
  }

  const { article, subcategory: subcategoryData } = data;
  const seo = article.seo ?? {};

  const title = seo.metaTitle ?? article.title;
  const description =
    seo.metaDescription ??
    article.excerpt ??
    subcategoryData.seo?.metaDescription ??
    `Άρθρο από την ενότητα ${subcategoryData.subcategory}.`;
  const canonical =
    seo.canonical ??
    `/efimerides/${subcategoryData.subcategorySlug ?? subcategoryData.slug}/${article.slug}`;
  const absoluteCanonical = toAbsoluteUrl(canonical);
  const imageUrl = toAbsoluteUrl(article.image?.src);
  const keywords = seo.keywords ?? subcategoryData.seo?.keywords;

  const mainArea = (article as { mainArea?: string }).mainArea;
  const latRaw = (article as { lat?: number | string }).lat;
  const lngRaw = (article as { lng?: number | string }).lng;
  const latitude = typeof latRaw === "number" ? latRaw : typeof latRaw === "string" ? Number(latRaw) : undefined;
  const longitude =
    typeof lngRaw === "number" ? lngRaw : typeof lngRaw === "string" ? Number(lngRaw) : undefined;

  const otherMeta: Record<string, string> = { "geo.region": "GR" };
  if (typeof mainArea === "string" && mainArea.trim().length > 0) {
    otherMeta["geo.placename"] = mainArea.trim();
  }
  if (Number.isFinite(latitude) && Number.isFinite(longitude)) {
    otherMeta["geo.position"] = `${latitude};${longitude}`;
    otherMeta["ICBM"] = `${latitude}, ${longitude}`;
  }

  return {
    title,
    description,
    keywords,
    alternates: absoluteCanonical
      ? {
          canonical: absoluteCanonical,
        }
      : undefined,
    openGraph: {
      type: "article",
      title,
      description,
      url: absoluteCanonical,
      images: [imageUrl ? { url: imageUrl } : DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: imageUrl ? "summary_large_image" : "summary",
      title,
      description,
      images: imageUrl ? [imageUrl] : undefined,
    },
    other: otherMeta,
  };
}

export default async function EfimeridesArticlePage({ params }: PageProps) {
  const { subcategory, slug } = await params;
  const locale = await getRequestLocale();
  const data = await getEfimeridesArticle(subcategory, slug, locale);

  if (!data) {
    notFound();
  }

  const { article, subcategory: subcategoryData } = data;
  const rawImageSrc =
    typeof article.image?.src === "string" && article.image.src.trim().length > 0
      ? article.image.src.trim()
      : undefined;
  const sources: ArticleSource[] = [];
  if (Array.isArray(article.sources)) {
    sources.push(...(article.sources as ArticleSource[]));
  } else if (article.sources) {
    sources.push(article.sources as ArticleSource);
  }
  if (article.source) {
    sources.push(article.source as ArticleSource);
  }
  const mainArea = (article as { mainArea?: string }).mainArea;
  const subLocation = (article as { subLocation?: string }).subLocation;
  const subLocation2 = (article as { subLocation2?: string }).subLocation2;
  const collectionSlug = subcategoryData.subcategorySlug ?? subcategoryData.slug;

  return (
    <ArticleView
      categoryLabel={subcategoryData.category}
      subcategoryLabel={subcategoryData.subcategory}
      collectionPath={`/efimerides/${collectionSlug}`}
      title={article.title}
      author={typeof article.author === "string" ? article.author : undefined}
      date={typeof article.date === "string" ? article.date : undefined}
      excerpt={article.excerpt}
      image={rawImageSrc ? { src: rawImageSrc, alt: article.image?.alt } : undefined}
      content={article.content}
      variant="plates"
      locale={locale}
    >
      {/* Sources, location and JSON-LD stay in the reading column;
          the card grids below are wider on purpose. */}
      <div className="article__col">
        <LinkedArticles
          entries={(article as { relatedArticles?: unknown }).relatedArticles}
          fallbackCategoryKey="efimerides"
          fallbackSubcategorySlug={subcategoryData.subcategorySlug ?? subcategoryData.slug}
        />

        <LocationDetails
          mainArea={mainArea}
          subLocation={subLocation}
          subLocation2={subLocation2}
          locale={locale}
        />

        <ArticleSources
          sources={sources}
          articleDate={typeof article.date === "string" ? article.date : undefined}
          articleAuthor={typeof article.author === "string" ? article.author : undefined}
          locale={locale}
        />

        <JsonLd
          data={articleJsonLd({
            category: { slug: "efimerides", name: "Εφημερίδες" },
            subcategory: { slug: collectionSlug, name: subcategoryData.subcategory },
            article,
            sources,
          })}
        />
      </div>

      <RelatedArticles
        subcategorySlug={subcategoryData.subcategorySlug ?? subcategoryData.slug}
        currentArticleId={article.id}
      />

      <SameAreaArticles
        mainArea={mainArea}
        currentArticleId={article.id}
      />

      <RandomArticles currentArticleId={article.id} />

    </ArticleView>
  );
}
