import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

import { JsonLd, collectionJsonLd } from "@/components/seo/json-ld";
import { GuideLead } from "@/components/category/collection-guide";
import { CollectionPreview } from "@/components/category/collection-preview";
import { getAllLaografiaSubcategories } from "@/lib/laografia";
import { getRequestLocale } from "@/lib/locale-server";
import { translateSubcategoryLabel } from "@/lib/translations";

/** How many records each collection shows before the button through. */
const PREVIEW = 3;

const META = {
  el: {
    title: "Ελληνική λαογραφία: παραδόσεις και θρύλοι",
    description:
      "Βρυκόλακες, νεράιδες, στοιχειά, καλικάντζαροι, λάμιες και δράκοι: λαϊκές παραδόσεις από όλη την Ελλάδα, καθεμία με την πηγή και τον τόπο της.",
  },
  en: {
    title: "Greek folklore: creatures, legends and folk beliefs",
    description:
      "Greek folklore creatures and legends: vampires (vrykolakes), nereids, haunting spirits, kallikantzaroi, lamias and dragons, each record with its source and place.",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();
  return pageMetadata({ path: "/laografia", locale, ...META[locale] });
}

const INTRO = {
  el: "Αρχείο με παραδόσεις για τα πλάσματα της ελληνικής λαογραφίας, από βιβλία, περιηγητές και λαογραφικά περιοδικά. Οι μεγαλύτερες συλλογές αφορούν τους [βρυκόλακες](/laografia/vrikolakes), τα [στοιχειά](/laografia/stoixeia), τις [νεράιδες](/laografia/neraides) και τους [καλικάντζαρους](/laografia/kalikatzaroi). Κάθε ιστορία έχει την πηγή και τον τόπο της, και μπορείς να τις δεις όλες στον [χάρτη της λαογραφίας](/chartis-laografia).",
  en: "An archive of the creatures of Greek folklore, drawn from books, travellers' accounts and folklore journals. The largest collections cover [Greek vampires](/laografia/vrikolakes), the [stoicheia, or haunting spirits](/laografia/stoixeia), the [nereids](/laografia/neraides) and the [kallikantzaroi](/laografia/kalikatzaroi), the goblins of Christmas. Every story carries its source and its place, and all of them are on the [folklore map of Greece](/chartis-laografia).",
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
          locale,
          name: META[locale].title,
          description: META[locale].description,
          crumbs: [{ name: locale === "en" ? "Folklore" : "Λαογραφία", path: "/laografia" }],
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
              {locale === "en" ? "Greek folklore: creatures and legends" : "Ελληνικές λαϊκές παραδόσεις"}
            </h1>
          </div>
          <p className="shead__desc">
            {locale === "en"
              ? `${totalArticles} records of haunted places, folk beliefs and stories passed down through generations.`
              : `${totalArticles} τεκμήρια: στοιχειωμένοι τόποι, λαϊκές δοξασίες και ιστορίες που ταξιδεύουν από γενιά σε γενιά.`}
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
