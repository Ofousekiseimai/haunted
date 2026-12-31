import type { Metadata } from "next";

import { ArticleView } from "@/components/article/article-view";
import { notFound } from "next/navigation";

import { JsonLd, articleJsonLd } from "@/components/seo/json-ld";
import { DEFAULT_OG_IMAGE } from "@/lib/seo";
import { LocationDetails } from "@/components/article/location-details";
import { ArticleSources, type ArticleSource } from "@/components/article/article-sources";
import { RelatedArticles } from "@/components/article/related-articles";
import { SameAreaArticles } from "@/components/article/same-area-articles";
import { RandomArticles } from "@/components/article/random-articles";
import { getAllLaografiaArticleParams, getLaografiaArticle } from "@/lib/laografia";
import { getRequestLocale } from "@/lib/locale-server";
import { translateCategoryLabel, translateSubcategoryLabel } from "@/lib/translations";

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
  return getAllLaografiaArticleParams();
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { subcategory: subcategorySlug, slug } = await params;
  const locale = await getRequestLocale();
  const data = await getLaografiaArticle(subcategorySlug, slug, locale);

  if (!data) {
    return {};
  }

  const { article, subcategory } = data;
  const articleSeo = article.seo ?? {};
  const title = articleSeo.metaTitle ?? article.title;
  const description =
    articleSeo.metaDescription ??
    article.excerpt ??
    subcategory.seo?.metaDescription ??
    `Άρθρο από την ενότητα ${subcategory.subcategory}.`;
  const canonicalUrl =
    articleSeo.canonical ??
    `/laografia/${subcategory.subcategorySlug}/${article.slug}`;
  const absoluteCanonical = toAbsoluteUrl(canonicalUrl);
  const imageUrl = toAbsoluteUrl(article.image?.src);
  const keywords = articleSeo.keywords ?? subcategory.seo?.keywords;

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
    alternates: absoluteCanonical
      ? {
          canonical: absoluteCanonical,
        }
      : undefined,
    keywords,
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

export default async function LaografiaArticlePage({ params }: PageProps) {
  const { subcategory: subcategorySlug, slug } = await params;
  const locale = await getRequestLocale();
  const data = await getLaografiaArticle(subcategorySlug, slug, locale);

  if (!data) {
    notFound();
  }

  const { article, subcategory } = data;
  const sources: ArticleSource[] = [];

  if (Array.isArray(article.sources)) {
    sources.push(...(article.sources as ArticleSource[]));
  } else if (article.sources) {
    sources.push(article.sources as ArticleSource);
  }

  if (article.source) {
    sources.push(article.source as ArticleSource);
  }

  const localizedCategory = translateCategoryLabel(subcategory.category, subcategory.category, locale);
  const localizedSubcategory = translateSubcategoryLabel(
    subcategory.subcategorySlug ?? subcategory.slug,
    subcategory.subcategory,
    locale,
  );

  const mainArea = (article as { mainArea?: string }).mainArea;
  const subLocation = (article as { subLocation?: string }).subLocation;
  const subLocation2 = (article as { subLocation2?: string }).subLocation2;
  const collectionSlug = subcategory.subcategorySlug ?? subcategory.slug;

  return (
    <ArticleView
      categoryLabel={localizedCategory}
      subcategoryLabel={localizedSubcategory}
      collectionPath={`/laografia/${collectionSlug}`}
      title={article.title}
      author={typeof article.author === "string" ? article.author : undefined}
      date={typeof article.date === "string" ? article.date : undefined}
      excerpt={article.excerpt}
      image={article.image?.src ? { src: article.image.src, alt: article.image?.alt } : undefined}
      content={article.content}
      variant="gallery"
      locale={locale}
    >
      {/* Sources, location and JSON-LD stay in the reading column;
          the card grids below are wider on purpose. */}
      <div className="article__col">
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
            category: { slug: "laografia", name: "Λαογραφία" },
            subcategory: { slug: collectionSlug, name: subcategory.subcategory },
            article,
            sources,
          })}
        />
      </div>

      <RelatedArticles
        subcategorySlug={subcategory.subcategorySlug ?? subcategory.slug}
        currentArticleId={article.id}
      />

      <SameAreaArticles mainArea={mainArea} currentArticleId={article.id} />

      <RandomArticles currentArticleId={article.id} />

    </ArticleView>
  );
}
