import type { Metadata } from "next";
import { JsonLd, collectionJsonLd } from "@/components/seo/json-ld";
import { GuideLead, GuideSections } from "@/components/category/collection-guide";
import { getCollectionGuide } from "@/lib/collection-guides";
import { DEFAULT_OG_IMAGE } from "@/lib/seo";
import { notFound } from "next/navigation";

import { Section } from "@/components/section";
import {
  getAllLaografiaSubcategoryParams,
  getLaografiaSubcategory,
  type LaografiaSubcategory,
} from "@/lib/laografia";
import { translateCategoryLabel, translateSubcategoryLabel } from "@/lib/translations";
import { formatCollectionDescription } from "@/lib/description";
import { getRequestLocale } from "@/lib/locale-server";
import { SectionHeader } from "@/components/section-header";
import { CategoryArticleCard } from "@/components/category/article-card";

type PageProps = {
  params: Promise<{
    subcategory: string;
  }>;
};

export async function generateStaticParams() {
  return getAllLaografiaSubcategoryParams();
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { subcategory: subcategorySlug } = await params;
  const locale = await getRequestLocale();
  const subcategory = await getLaografiaSubcategory(subcategorySlug, locale);

  if (!subcategory) {
    return {};
  }

  const guide = getCollectionGuide(
    "laografia",
    subcategory.subcategorySlug ?? subcategory.slug,
    subcategory.articles.length,
    locale,
  );
  const title =
    guide?.title ??
    subcategory.seo?.metaTitle ?? subcategory.subcategory;
  const description = guide?.description ?? formatCollectionDescription(
    subcategory.seo?.metaDescription,
    subcategory.articles.length,
    `Συλλογή ιστοριών για την ενότητα ${subcategory.subcategory}.`,
  );
  // Always the served URL: stored seo.canonical values were stale (e.g. /laografia/nerades).
  const canonical = `/laografia/${subcategory.subcategorySlug}`;

  return {
    title,
    description,
    alternates: {
      canonical,
    },
    keywords: subcategory.seo?.keywords,
    openGraph: {
      type: "website",
      title,
      description,
      url: canonical,
      images: [subcategory.articles.find((entry) => entry.image?.src)?.image?.src ?? DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

function getLocationLabel(article: LaografiaSubcategory["articles"][number]) {
  if (Array.isArray(article.locationTags) && article.locationTags.length > 0) {
    const fromTags = article.locationTags.find(
      (entry): entry is string => typeof entry === "string" && entry.trim().length > 0,
    );
    if (fromTags) {
      return fromTags;
    }
  }

  const candidates = [
    (article as { mainArea?: string }).mainArea,
    (article as { subLocation?: string }).subLocation,
    (article as { subLocation2?: string }).subLocation2,
  ];

  for (const candidate of candidates) {
    if (typeof candidate === "string" && candidate.trim().length > 0) {
      return candidate;
    }
  }

  return undefined;
}

function getTags(article: LaografiaSubcategory["articles"][number]) {
  if (!Array.isArray((article as { tags?: unknown }).tags)) {
    return undefined;
  }

  const tags = (article as { tags?: unknown }).tags as unknown[];
  const filtered = tags.filter(
    (entry): entry is string => typeof entry === "string" && entry.trim().length > 0,
  );

  return filtered.length ? filtered : undefined;
}

export default async function LaografiaSubcategoryPage({ params }: PageProps) {
  const { subcategory: subcategorySlug } = await params;
  const locale = await getRequestLocale();
  const subcategory = await getLaografiaSubcategory(subcategorySlug, locale);

  if (!subcategory) {
    notFound();
  }

  const localizedCategory = translateCategoryLabel(subcategory.category, subcategory.category, locale);
  const localizedSubcategory = translateSubcategoryLabel(
    subcategory.subcategorySlug ?? subcategory.slug,
    subcategory.subcategory,
    locale,
  );

  const guide = getCollectionGuide(
    "laografia",
    subcategory.subcategorySlug ?? subcategory.slug,
    subcategory.articles.length,
    locale,
  );
  const basePath = `/laografia/${subcategory.subcategorySlug ?? subcategory.slug}`;

  return (
    <Section className="container space-y-12">
      <JsonLd
        data={collectionJsonLd({
          path: `/laografia/${subcategory.subcategorySlug}`,
          name: subcategory.subcategory,
          description: guide?.description ?? subcategory.seo?.metaDescription,
          crumbs: [
            { name: "Λαογραφία", path: "/laografia" },
            { name: subcategory.subcategory, path: `/laografia/${subcategory.subcategorySlug}` },
          ],
          items: subcategory.articles.map((entry) => ({
            name: entry.title,
            path: `/laografia/${subcategory.subcategorySlug}/${entry.slug}`,
            image: entry.image?.src,
          })),
        })}
      />
      <SectionHeader
        eyebrow={localizedCategory}
        title={guide?.heading ?? localizedSubcategory}
        description={guide?.description ?? formatCollectionDescription(
          subcategory.seo?.metaDescription,
          subcategory.articles.length,
          locale === "en"
            ? `See ${subcategory.articles.length} stories and testimonies for ${localizedSubcategory}.`
            : `Δες ${subcategory.articles.length} ιστορίες και μαρτυρίες για την ενότητα ${subcategory.subcategory}.`,
        )}
      />

      {guide && (
        <GuideLead text={guide.lead} basePath={basePath} articles={subcategory.articles} />
      )}

      <div className="recs">
        {subcategory.articles.map((article) => (
          <CategoryArticleCard
            key={`${article.id}-${article.slug}`}
            href={`/laografia/${subcategory.subcategorySlug}/${article.slug}`}
            title={article.title}
            excerpt={article.excerpt}
            date={article.date as string | undefined}
            author={article.author as string | undefined}
            location={getLocationLabel(article)}
            tags={getTags(article)}
            image={article.image}
            variant="gallery"
            locale={locale}
          />
        ))}
      </div>
      {guide && (
        <GuideSections
          sections={guide.sections}
          basePath={basePath}
          articles={subcategory.articles}
        />
      )}
    </Section>
  );
}
