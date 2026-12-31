import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

import { JsonLd, collectionJsonLd } from "@/components/seo/json-ld";
import { CollectionPreview } from "@/components/category/collection-preview";
import { getAllEtaireiaSubcategories } from "@/lib/etaireia";
import { GuideLead } from "@/components/category/collection-guide";
import { getRequestLocale } from "@/lib/locale-server";
import { translateSubcategoryLabel } from "@/lib/translations";

const META = {
  el: {
    title: "Εταιρεία Ψυχικών Ερευνών: ιστορία και αρχείο",
    description:
      "Η ελληνική Εταιρεία Ψυχικών Ερευνών του Άγγελου Τανάγρα (1923): μέντιουμ, πειράματα τηλεπάθειας, τηλεκίνηση και διαλέξεις μέσα από δημοσιεύματα της εποχής.",
  },
  en: {
    title: "Greek Society for Psychical Research: history and archive",
    description:
      "The Greek Society for Psychical Research, founded in Athens in 1923 by Angelos Tanagras: mediums, telepathy experiments, telekinesis cases and lectures.",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();
  return pageMetadata({ path: "/etaireia-psychikon-ereynon", locale, ...META[locale] });
}

const INTRO = {
  el: "Η Εταιρεία Ψυχικών Ερευνών (Ε.Ψ.Ε.) ιδρύθηκε στην Αθήνα το 1923, με πρωτεργάτη τον [Άγγελο Τανάγρα](/aggelos-tanagras), τον Παύλο Νιρβάνα και την Καλλιρρόη Παρρέν. Μελετούσε την τηλεπάθεια, τη διόραση, την ψυχομετρία και την τηλεκίνηση με [μέντιουμ](/etaireia-psychikon-ereynon/medium-etaireias) και [πειράματα](/etaireia-psychikon-ereynon/peiramata). Την ιστορία της αφηγείται ο ίδιος ο Τανάγρας σε [συνέντευξη του 1928](/etaireia-psychikon-ereynon/peiramata/ta-pente-chronia-tis-etaireias-psychikon-ereynon-synenteuxi-tanagra-1928).",
  en: "The Greek Society for Psychical Research (Εταιρεία Ψυχικών Ερευνών, Ε.Ψ.Ε.) was founded in Athens in 1923 by [Angelos Tanagras](/aggelos-tanagras), together with the writers Pavlos Nirvanas and Kallirhoe Parren. It studied telepathy, clairvoyance, psychometry and telekinesis with its own [mediums](/etaireia-psychikon-ereynon/medium-etaireias) and [experiments](/etaireia-psychikon-ereynon/peiramata), some of them carried out with Paris, Vienna, Warsaw and London. Tanagras tells its story himself in a [1928 interview](/etaireia-psychikon-ereynon/peiramata/ta-pente-chronia-tis-etaireias-psychikon-ereynon-synenteuxi-tanagra-1928).",
};

/** How many records each collection shows before the button through. */
const PREVIEW = 3;

export default async function EtaireiaIndexPage() {
  const locale = await getRequestLocale();
  const subcategories = await getAllEtaireiaSubcategories(locale);
  const totalArticles = subcategories.reduce(
    (count, subcategory) => count + (subcategory.articles?.length ?? 0),
    0,
  );

  return (
    <>
      <JsonLd
        data={collectionJsonLd({
          path: "/etaireia-psychikon-ereynon",
          locale,
          name: META[locale].title,
          description: META[locale].description,
          crumbs: [{ name: locale === "en" ? "Greek Society for Psychical Research" : "Εταιρεία Ψυχικών Ερευνών", path: "/etaireia-psychikon-ereynon" }],
          items: subcategories.map((entry) => ({
            name: entry.subcategory,
            path: `/etaireia-psychikon-ereynon/${entry.subcategorySlug ?? entry.slug}`,
          })),
        })}
      />
      <div className="frame page-head">
        <div className="shead">
          <div>
            <div className="shead__kicker">
              <span className="mark" aria-hidden="true" />
              <span className="mono">
                {locale === "en" ? "Psychical research" : "Ψυχικές έρευνες"}
              </span>
            </div>
            <h1 className="shead__title">
              {locale === "en"
                ? "Greek Society for Psychical Research"
                : "Αρχείο Εταιρείας Ψυχικών Ερευνών"}
            </h1>
          </div>
          <p className="shead__desc">
            {locale === "en"
              ? `${totalArticles} records: psi experiments, publications and correspondence from the historical Society.`
              : `${totalArticles} τεκμήρια: πειράματα, δημοσιεύσεις και αλληλογραφία από την ιστορική Εταιρεία Ψυχικών Ερευνών.`}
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
              href={`/etaireia-psychikon-ereynon/${slug}`}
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
