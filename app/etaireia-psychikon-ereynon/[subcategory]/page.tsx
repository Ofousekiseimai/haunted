import type { Metadata } from "next";
import { JsonLd, collectionJsonLd } from "@/components/seo/json-ld";
import { GuideLead, GuideSections } from "@/components/category/collection-guide";
import { getCollectionGuide } from "@/lib/collection-guides";
import { DEFAULT_OG_IMAGE } from "@/lib/seo";
import { notFound, redirect } from "next/navigation";

import { CategoryArticleCard } from "@/components/category/article-card";
import { Section } from "@/components/section";
import { SectionHeader } from "@/components/section-header";
import {
  getAllEtaireiaSubcategoryParams,
  getEtaireiaSubcategory,
  type EtaireiaSubcategory,
} from "@/lib/etaireia";
import { formatCollectionDescription } from "@/lib/description";
import { getRequestLocale } from "@/lib/locale-server";
import { translateCategoryLabel, translateSubcategoryLabel } from "@/lib/translations";

type PageProps = {
  params: Promise<{
    subcategory: string;
  }>;
};

function getCanonicalSlug(subcategory: EtaireiaSubcategory) {
  return (
    subcategory.seo?.canonical ??
    `/etaireia-psychikon-ereynon/${subcategory.subcategorySlug ?? subcategory.slug}`
  );
}

function getLocationLabel(article: EtaireiaSubcategory["articles"][number]) {
  if (Array.isArray(article.locationTags)) {
    const fromTags = article.locationTags.find(
      (entry): entry is string => typeof entry === "string" && entry.trim().length > 0,
    );
    if (fromTags) {
      return fromTags;
    }
  }

  const candidates = [article.mainArea, article.subLocation, article.subLocation2];
  for (const candidate of candidates) {
    if (typeof candidate === "string" && candidate.trim().length > 0) {
      return candidate;
    }
  }

  return undefined;
}

export async function generateStaticParams() {
  return getAllEtaireiaSubcategoryParams();
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { subcategory: subcategorySlug } = await params;
  const locale = await getRequestLocale();
  const subcategory = await getEtaireiaSubcategory(subcategorySlug, locale);

  if (!subcategory) {
    return {};
  }

  const guide = getCollectionGuide(
    "etaireia-psychikon-ereynon",
    subcategory.subcategorySlug ?? subcategory.slug,
    subcategory.articles.length,
    locale,
  );
  const title =
    guide?.title ??
    subcategory.seo?.metaTitle ??
    translateSubcategoryLabel(subcategory.subcategorySlug ?? subcategory.slug, subcategory.subcategory, locale);
  const description = guide?.description ?? formatCollectionDescription(
    subcategory.seo?.metaDescription,
    subcategory.articles.length,
    locale === "en"
      ? `Records, articles, and experiments for ${translateSubcategoryLabel(
          subcategory.subcategorySlug ?? subcategory.slug,
          subcategory.subcategory,
          locale,
        )}.`
      : `Τεκμήρια, άρθρα και πειράματα για την ενότητα ${subcategory.subcategory}.`,
  );
  const canonical = getCanonicalSlug(subcategory);

  return {
    title,
    description,
    keywords: subcategory.seo?.keywords,
    alternates: {
      canonical,
    },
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

export default async function EtaireiaSubcategoryPage({ params }: PageProps) {
  const { subcategory: subcategorySlug } = await params;

  if (subcategorySlug === "index") {
    redirect("/etaireia-psychikon-ereynon");
  }

  const locale = await getRequestLocale();
  const subcategory = await getEtaireiaSubcategory(subcategorySlug, locale);

  if (!subcategory) {
    notFound();
  }

  const categoryLabel = translateCategoryLabel("etaireia-psychikon-ereynon", "Εταιρεία Ψυχικών Ερευνών", locale);
  const subLabel = translateSubcategoryLabel(
    subcategory.subcategorySlug ?? subcategory.slug,
    subcategory.subcategory,
    locale,
  );

  const guide = getCollectionGuide(
    "etaireia-psychikon-ereynon",
    subcategory.subcategorySlug ?? subcategory.slug,
    subcategory.articles.length,
    locale,
  );
  const basePath = `/etaireia-psychikon-ereynon/${subcategory.subcategorySlug ?? subcategory.slug}`;

  return (
    <Section className="container space-y-12" customPaddings="py-12 lg:py-20">
      <JsonLd
        data={collectionJsonLd({
          path: `/etaireia-psychikon-ereynon/${subcategory.subcategorySlug}`,
          name: subcategory.subcategory,
          description: guide?.description ?? subcategory.seo?.metaDescription,
          crumbs: [
            { name: "Εταιρεία Ψυχικών Ερευνών", path: "/etaireia-psychikon-ereynon" },
            { name: subcategory.subcategory, path: `/etaireia-psychikon-ereynon/${subcategory.subcategorySlug}` },
          ],
          items: subcategory.articles.map((entry) => ({
            name: entry.title,
            path: `/etaireia-psychikon-ereynon/${subcategory.subcategorySlug}/${entry.slug}`,
            image: entry.image?.src,
          })),
        })}
      />
      <SectionHeader
        eyebrow={categoryLabel}
        title={guide?.heading ?? subLabel}
        description={guide?.description ?? formatCollectionDescription(
          subcategory.seo?.metaDescription,
          subcategory.articles.length,
          locale === "en"
            ? `Collection of ${subcategory.articles.length} records for ${subLabel}.`
            : `Συλλογή ${subcategory.articles.length} τεκμηρίων για ${subcategory.subcategory}.`,
        )}
      />

      {guide && (
        <GuideLead text={guide.lead} basePath={basePath} articles={subcategory.articles} />
      )}

      <div className="clips">
        {subcategory.articles.map((article) => {
          const location = getLocationLabel(article);
          const tags = Array.isArray(article.tags)
            ? article.tags.filter((tag): tag is string => typeof tag === "string")
            : undefined;

          return (
            <CategoryArticleCard
              key={`${article.id}-${article.slug}`}
              href={`/etaireia-psychikon-ereynon/${subcategory.subcategorySlug ?? subcategory.slug}/${article.slug}`}
              title={article.title}
              excerpt={article.excerpt}
              date={article.date as string | undefined}
              author={article.author as string | undefined}
              location={location}
              tags={tags}
              image={article.image}
              locale={locale}
            />
          );
        })}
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
