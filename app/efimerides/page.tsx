import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

import { JsonLd, collectionJsonLd } from "@/components/seo/json-ld";
import { GuideLead } from "@/components/category/collection-guide";
import { CollectionPreview } from "@/components/category/collection-preview";
import { getAllEfimeridesSubcategories } from "@/lib/efimerides";
import { getRequestLocale } from "@/lib/locale-server";
import { translateSubcategoryLabel } from "@/lib/translations";

const META = {
  el: {
    title: "Παράξενα φαινόμενα και μαγεία σε παλιές εφημερίδες",
    description:
      "Αρχείο δημοσιευμάτων του ελληνικού Τύπου για στοιχειωμένα σπίτια, φαντάσματα, μάγισσες, πνευματισμό και εγκλήματα, με την εφημερίδα και την ημερομηνία τους.",
  },
  en: {
    title: "Paranormal phenomena in Greece: old newspaper reports",
    description:
      "Paranormal phenomena in Greece as the press reported them: haunted houses, ghosts, witches, spiritualism and crimes, each with its newspaper and date.",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();
  return pageMetadata({ path: "/efimerides", locale, ...META[locale] });
}

/** How many records each collection shows before the button through. */
const PREVIEW = 3;

const INTRO = {
  el: "Μεταγραφές δημοσιευμάτων από τον ελληνικό Τύπο: [παράξενα φαινόμενα](/efimerides/fainomena) και στοιχειωμένα σπίτια, [μάγισσες και μαγεία](/efimerides/mageia), [πνευματισμός](/efimerides/pnevmatismos) και [εγκληματικές υποθέσεις](/efimerides/egklimata). Κάθε κείμενο έχει την εφημερίδα και την ημερομηνία του, και υπάρχει και στον [χάρτη των εφημερίδων](/chartis-efimerides).",
  en: "Reports from the Greek press, transcribed and translated: [strange phenomena](/efimerides/fainomena) and haunted houses, [witches and magic](/efimerides/mageia), [spiritualism](/efimerides/pnevmatismos) and [criminal cases](/efimerides/egklimata). Each text names its newspaper and date, and can also be found on the [newspaper map](/chartis-efimerides).",
};

export default async function EfimeridesIndexPage() {
  const locale = await getRequestLocale();
  const subcategories = await getAllEfimeridesSubcategories(locale);
  const totalArticles = subcategories.reduce(
    (count, subcategory) => count + (subcategory.articles?.length ?? 0),
    0,
  );

  return (
    <>
      <JsonLd
        data={collectionJsonLd({
          path: "/efimerides",
          locale,
          name: META[locale].title,
          description: META[locale].description,
          crumbs: [{ name: locale === "en" ? "Newspapers" : "Εφημερίδες", path: "/efimerides" }],
          items: subcategories.map((entry) => ({
            name: entry.subcategory,
            path: `/efimerides/${entry.subcategorySlug ?? entry.slug}`,
          })),
        })}
      />
      <div className="frame page-head">
        <div className="shead">
          <div>
            <div className="shead__kicker">
              <span className="mark" aria-hidden="true" />
              <span className="mono">{locale === "en" ? "The press" : "Εφημερίδες"}</span>
            </div>
            <h1 className="shead__title">
              {locale === "en" ? "Paranormal phenomena in the Greek press" : "Αρχείο Εφημερίδων"}
            </h1>
          </div>
          <p className="shead__desc">
            {locale === "en"
              ? `${totalArticles} records from the Greek press: strange phenomena, crimes and rituals as they were reported.`
              : `${totalArticles} τεκμήρια από τον ελληνικό Τύπο: παράξενα φαινόμενα, εγκλήματα και τελετές όπως καταγράφηκαν.`}
          </p>
        </div>
      </div>

      <div className="frame">
          <GuideLead text={INTRO[locale]} />
      </div>

      <div className="frame">
        {subcategories.map((subcategory) => {
          const slug = subcategory.subcategorySlug ?? subcategory.slug;
          return (
            <CollectionPreview
              key={slug}
              title={translateSubcategoryLabel(slug, subcategory.subcategory, locale)}
              href={`/efimerides/${slug}`}
              articles={(subcategory.articles ?? []).slice(0, PREVIEW)}
              total={subcategory.articles?.length ?? 0}
              variant="plates"
              locale={locale}
            />
          );
        })}
      </div>
    </>
  );
}
