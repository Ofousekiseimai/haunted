import type { Metadata } from "next";
import { DEFAULT_OG_IMAGE } from "@/lib/seo";

import { JsonLd, collectionJsonLd } from "@/components/seo/json-ld";
import { GuideLead } from "@/components/category/collection-guide";
import { CollectionPreview } from "@/components/category/collection-preview";
import { getAllLaografiaSubcategories } from "@/lib/laografia";
import { getRequestLocale } from "@/lib/locale-server";
import { translateSubcategoryLabel } from "@/lib/translations";

/** How many records each collection shows before the button through. */
const PREVIEW = 3;

export const metadata: Metadata = {
  title: "Ελληνική λαογραφία: παραδόσεις και θρύλοι",
  description:
    "Βρυκόλακες, νεράιδες, στοιχειά, καλικάντζαροι, λάμιες και δράκοι: λαϊκές παραδόσεις από όλη την Ελλάδα, καθεμία με την πηγή και τον τόπο της.",
  alternates: {
    canonical: "https://haunted.gr/laografia",
  },
  openGraph: {
    images: [DEFAULT_OG_IMAGE],
    type: "website",
    title: "Ελληνική λαογραφία: παραδόσεις και θρύλοι",
    description:
      "Στοιχειά, νεράιδες, βρυκόλακες, καλικάντζαροι και άλλα όντα της ελληνικής παράδοσης, με πηγές και τόπους.",
    url: "https://haunted.gr/laografia",
  },
};

export default async function LaografiaIndexPage() {
  const locale = await getRequestLocale();
  const subcategories = await getAllLaografiaSubcategories(locale);
  const totalArticles = subcategories.reduce(
    (count, entry) => count + (entry.articles?.length ?? 0),
    0,
  );

  return (
    <>
      <JsonLd
        data={collectionJsonLd({
          path: "/laografia",
          name: "Λαογραφικές παραδόσεις της Ελλάδας",
          description: "Στοιχειά, νεράιδες, βρυκόλακες, καλικάντζαροι και άλλα όντα της ελληνικής παράδοσης, με πηγές και τόπους.",
          crumbs: [{ name: "Λαογραφία", path: "/laografia" }],
          items: subcategories.map((entry) => ({
            name: entry.subcategory,
            path: `/laografia/${entry.subcategorySlug ?? entry.slug}`,
          })),
        })}
      />
      <div className="frame page-head">
        <div className="shead">
          <div>
            <div className="shead__kicker">
              <span className="mark" aria-hidden="true" />
              <span className="mono">{locale === "en" ? "Folklore" : "Λαογραφία"}</span>
            </div>
            <h1 className="shead__title">
              {locale === "en" ? "Folk traditions" : "Ελληνικές λαϊκές παραδόσεις"}
            </h1>
          </div>
          <p className="shead__desc">
            {locale === "en"
              ? `${totalArticles} records of haunted places, folk beliefs and stories passed down through generations.`
              : `${totalArticles} τεκμήρια: στοιχειωμένοι τόποι, λαϊκές δοξασίες και ιστορίες που ταξιδεύουν από γενιά σε γενιά.`}
          </p>
        </div>
      </div>

      {locale === "el" && (
        <div className="frame">
          <GuideLead text="Αρχείο με παραδόσεις για τα πλάσματα της ελληνικής λαογραφίας, από βιβλία, περιηγητές και λαογραφικά περιοδικά. Οι μεγαλύτερες συλλογές αφορούν τους [βρυκόλακες](/laografia/vrikolakes), τα [στοιχειά](/laografia/stoixeia), τις [νεράιδες](/laografia/neraides) και τους [καλικάντζαρους](/laografia/kalikatzaroi). Κάθε ιστορία έχει την πηγή και τον τόπο της, και μπορείς να τις δεις όλες στον [χάρτη της λαογραφίας](/chartis-laografia)." />
        </div>
      )}

      <div className="frame">
        {subcategories.map((subcategory) => {
          const slug = subcategory.subcategorySlug ?? subcategory.slug;
          return (
            <CollectionPreview
              key={slug}
              title={translateSubcategoryLabel(slug, subcategory.subcategory, locale)}
              href={`/laografia/${slug}`}
              articles={(subcategory.articles ?? []).slice(0, PREVIEW)}
              total={subcategory.articles?.length ?? 0}
              variant="gallery"
              locale={locale}
            />
          );
        })}
      </div>
    </>
  );
}
