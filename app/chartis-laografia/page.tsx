import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

import { LaografiaMapShell } from "@/components/maps/laografia-map-shell";
import { MapIndex } from "@/components/maps/map-index";
import { getLaografiaMapData } from "@/lib/maps";
import { getRequestLocale } from "@/lib/locale-server";

const META = {
  el: {
    title: "Λαογραφικός Χάρτης Ελλάδας",
    description:
      "Διαδραστικός χάρτης της ελληνικής λαογραφίας: βρυκόλακες, νεράιδες, στοιχειά και άλλες παραδόσεις στον τόπο όπου καταγράφηκαν, με φίλτρα.",
  },
  en: {
    title: "Map of Greek folklore: vampires, nereids and spirits",
    description:
      "Interactive map of Greek folklore: vampires, nereids, haunting spirits and other legends placed where they were recorded, with filters by category and region.",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();
  return pageMetadata({ path: "/chartis-laografia", locale, ...META[locale] });
}

type PageProps = {
  searchParams: Promise<{
    subcategory?: string;
  }>;
};

export default async function LaografiaMapPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const locale = await getRequestLocale();
  const { articles, subcategories } = await getLaografiaMapData(locale);

  const initialSubcategory =
    params?.subcategory && subcategories.some((option) => option.value === params.subcategory)
      ? params.subcategory
      : undefined;

  return (
    <>
      <div className="frame page-head">
        <div className="shead">
          <div>
            <div className="shead__kicker">
              <span className="mark" aria-hidden="true" />
              <span className="mono">{locale === "en" ? "Folklore" : "Παραδόσεις"}</span>
            </div>
            <h1 className="shead__title">
              {locale === "en" ? "Folklore Map of Greece" : "Λαογραφικός Χάρτης"}
            </h1>
          </div>
          <p className="shead__desc">
            {locale === "en"
              ? "Legends, tales and testimonies, mapped by region and settlement."
              : "Παραδόσεις, αφηγήσεις και μαρτυρίες, χαρτογραφημένες ανά περιφέρεια και οικισμό."}
          </p>
        </div>
      </div>

      <LaografiaMapShell
        articles={articles}
        subcategories={subcategories}
        initialSubcategory={initialSubcategory}
      />

      <MapIndex articles={articles} locale={locale} />
    </>
  );
}
