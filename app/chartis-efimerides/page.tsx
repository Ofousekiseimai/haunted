import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

import { EfimeridesMapShell } from "@/components/maps/efimerides-map-shell";
import { MapIndex } from "@/components/maps/map-index";
import { getEfimeridesMapData } from "@/lib/maps";
import { getRequestLocale } from "@/lib/locale-server";

const META = {
  el: {
    title: "Διαδραστικός Χάρτης Εφημερίδων",
    description:
      "Περιηγηθείτε σε αρχειακά δημοσιεύματα από τον ελληνικό Τύπο με γεωγραφικά φίλτρα και θεματικές ενότητες.",
  },
  en: {
    title: "Map of paranormal phenomena and haunted places in Greece",
    description:
      "Interactive map of haunted houses, poltergeists, witches and mediums across Greece, built from old newspaper reports, with filters by subject and location.",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();
  return pageMetadata({ path: "/chartis-efimerides", locale, ...META[locale] });
}

export default async function EfimeridesMapPage() {
  const locale = await getRequestLocale();
  const { articles, subcategories } = await getEfimeridesMapData(locale);

  return (
    <>
      <div className="frame page-head">
        <div className="shead">
          <div>
            <div className="shead__kicker">
              <span className="mark" aria-hidden="true" />
              <span className="mono">{locale === "en" ? "Newspapers" : "Εφημερίδες"}</span>
            </div>
            <h1 className="shead__title">
              {locale === "en" ? "Map of Paranormal Greece" : "Χάρτης Συμβάντων"}
            </h1>
          </div>
          <p className="shead__desc">
            {locale === "en"
              ? "Reports from the Greek press, placed where they happened. Filter by subject and location."
              : "Δημοσιεύματα του ελληνικού Τύπου, τοποθετημένα εκεί όπου καταγράφηκαν. Φιλτράρετε ανά θεματική ενότητα και περιοχή."}
          </p>
        </div>
      </div>

      <EfimeridesMapShell articles={articles} subcategories={subcategories} />

      <MapIndex articles={articles} locale={locale} />
    </>
  );
}
