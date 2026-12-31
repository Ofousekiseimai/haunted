import type { Metadata } from "next";
import Link from "next/link";

import { GuideLead, GuideSections } from "@/components/category/collection-guide";
import { Section } from "@/components/section";
import { SectionHeader } from "@/components/section-header";
import { JsonLd, profileJsonLd } from "@/components/seo/json-ld";
import { getAllSubcategories, type Article } from "@/lib/content";
import { getRequestLocale } from "@/lib/locale-server";
import { DEFAULT_OG_IMAGE } from "@/lib/seo";
import { translateSubcategoryLabel } from "@/lib/translations";

const PATH = "/aggelos-tanagras";
const TITLE = "Άγγελος Τανάγρας: έργο, άρθρα και διαλέξεις";
const DESCRIPTION =
  "Ο Άγγελος Τανάγρας, γενικός αρχίατρος του ναυτικού και πρόεδρος της Εταιρείας Ψυχικών Ερευνών: συνεντεύξεις, άρθρα και πειράματα από τον Τύπο, 1924–1959.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `https://haunted.gr${PATH}` },
  openGraph: {
    type: "website",
    title: TITLE,
    description: DESCRIPTION,
    url: `https://haunted.gr${PATH}`,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

const EPE = "/etaireia-psychikon-ereynon";

// Every statement comes from the record it links to.
const LEAD = {
  el: `Ο Άγγελος Τανάγρας (Ευαγγελίδης) ήταν γενικός αρχίατρος του ναυτικού, πρόεδρος και διευθυντής των πειραμάτων της [Εταιρείας Ψυχικών Ερευνών](${EPE}) στην Αθήνα. Μελέτησε την τηλεπάθεια, τη διόραση και την τηλεκίνηση, και μίλησε γι' αυτές σε διαλέξεις, άρθρα και συνεντεύξεις επί δεκαετίες.`,
  en: `Angelos Tanagras (Evangelidis) was a former surgeon general of the Greek navy and the president of the [Greek Society for Psychical Research](${EPE}) in Athens. The records below, transcribed from the press of his time, cover his experiments, lectures and interviews.`,
};

const SECTIONS = [
  {
    heading: "Η ίδρυση της Εταιρείας Ψυχικών Ερευνών",
    body: [
      `Σε [συνέντευξη του 1928](${EPE}/peiramata/ta-pente-chronia-tis-etaireias-psychikon-ereynon-synenteuxi-tanagra-1928) ο ίδιος αφηγείται πώς ξεκίνησε η Εταιρεία πέντε χρόνια νωρίτερα: μετά από τρεις διαλέξεις του στο Λύκειο των Ελληνίδων, δημοσίευσε με τον Παύλο Νιρβάνα και την Καλλιρρόη Παρρέν έκκληση προς τους Έλληνες διανοουμένους. Από το 1925 η Εταιρεία εξέδιδε δικό της περιοδικό, και το 1927 ο Τανάγρας προήδρευσε σε μία από τις επτά ημέρες του 3ου διεθνούς συνεδρίου στη Σορβόννη.`,
    ],
  },
  {
    heading: "Τι πίστευε για τον πνευματισμό και τα μέντιουμ",
    body: [
      `Ο Τανάγρας δεν ήταν πνευματιστής. Σε [επιστολή του 1959](${EPE}/arthra-dialexeis/epistoli-tanagra-1959-psychophysiologia-pnevmatismos) έγραφε ότι ο πνευματισμός είναι «μια απλή αναπόδεικτη υπόθεση» και απέδιδε τα φαινόμενα σε λανθάνουσες ιδιότητες των ζωντανών οργανισμών. Την ίδια διαφωνία εξηγεί και στη [συνέντευξη του 1935](/efimerides/pnevmatismos/epikoinonia-me-nekrous-pnevmatismos-psychofysiologia-synentefxi-tanagra-1935) για την επικοινωνία με τους νεκρούς.`,
      `Προειδοποιούσε το κοινό για τους [αγύρτες του πνευματισμού](${EPE}/arthra-dialexeis/prosexete-tous-agyrtes-tou-pnevmatismou-tanagras-1933) και το 1933 [ζήτησε την επέμβαση της αστυνομίας](${EPE}/arthra-dialexeis/tanagras-zita-epemvasi-astynomias-1933) για τους ψευδομάγους και τα ανάξια μέντιουμ.`,
    ],
  },
  {
    heading: "Πειράματα, έρευνες και διαλέξεις",
    body: [
      `Το 1925 η Εταιρεία ταξίδεψε στο [Ηράκλειο](${EPE}/erevnes-fainomena/ta-katapliktika-psychika-fainomena-tou-irakleiou-ekstrateia-epe-1925) για να ελέγξει τα φαινόμενα ενός σπιτιού, και ο Τανάγρας τα παρουσίασε σε [διάλεξη στην Ακαδημία](${EPE}/arthra-dialexeis/to-ektoplasma-tou-irakleiou-dialexi-tanagra-1925). Το 1933 εξήγησε τη [βασκανία](${EPE}/arthra-dialexeis/to-mystirio-tis-vaskanias-ta-mentioum-zontana-radia-tanagras-1933) ως ψυχική ενέργεια και το 1937 μίλησε για την [ψυχοβολία](${EPE}/arthra-dialexeis/yparchei-psychiki-therapeftiki-energeia-psychovolia-tanagras-1937).`,
      `Το 1945 έδωσε στον «Παρνασσό» τη διάλεξη για τον [Χίτλερ ως μέντιουμ](${EPE}/arthra-dialexeis/o-fyrer-itan-mentioum-diaflexi-tanagra-parnassos-1945) και το 1948 δίδαξε για τα ψυχικά φαινόμενα στη [Σχολή Υπαστυνόμων](${EPE}/peiramata/ta-anatrichiastika-peiramata-methypnotikis-ypovolis-scholi-ypastynomon-1948).`,
    ],
  },
];

/** Records by him, or that name him in their title or summary. */
function isAbout(article: Article) {
  return [article.title, article.author, article.excerpt].some(
    (value) => typeof value === "string" && /Τανάγρα/i.test(value),
  );
}

function year(article: Article) {
  return typeof article.date === "string" ? article.date.slice(0, 4) : "";
}

export default async function TanagrasPage() {
  const locale = await getRequestLocale();
  // The Greek records decide which ones belong here; the English files spell
  // the name in Latin letters.
  const groups = (
    await Promise.all(
      ["etaireia-psychikon-ereynon", "efimerides"].map(async (category) => {
        const [greek, shown] = await Promise.all([
          getAllSubcategories(category),
          getAllSubcategories(category, locale),
        ]);
        return greek.map((entry) => {
          const ids = new Set(entry.articles.filter(isAbout).map((article) => article.id));
          const localized =
            shown.find((other) => other.subcategorySlug === entry.subcategorySlug) ?? entry;
          return {
            path: `/${category}/${entry.subcategorySlug}`,
            label: translateSubcategoryLabel(entry.subcategorySlug, entry.subcategory, locale),
            articles: localized.articles
              .filter((article) => ids.has(article.id))
              .sort((a, b) => String(a.date ?? "").localeCompare(String(b.date ?? ""))),
          };
        });
      }),
    )
  )
    .flat()
    .filter((group) => group.articles.length > 0);
  const total = groups.reduce((sum, group) => sum + group.articles.length, 0);

  return (
    <Section className="container space-y-12" customPaddings="py-12 lg:py-20">
      <JsonLd
        data={profileJsonLd({
          path: PATH,
          title: TITLE,
          description: DESCRIPTION,
          person: {
            name: "Άγγελος Τανάγρας",
            alternateName: ["Άγγελος Ευαγγελίδης", "Angelos Tanagras"],
            jobTitle: "Πρόεδρος της Εταιρείας Ψυχικών Ερευνών",
          },
        })}
      />
      <SectionHeader
        eyebrow={locale === "en" ? "Society for Psychical Research" : "Εταιρεία Ψυχικών Ερευνών"}
        title={locale === "en" ? "Angelos Tanagras" : "Άγγελος Τανάγρας"}
        description={
          locale === "en"
            ? `${total} records from the press of his time, with source and date.`
            : `${total} τεκμήρια από τον Τύπο της εποχής του, με πηγή και ημερομηνία.`
        }
      />

      <GuideLead text={LEAD[locale]} />
      {locale === "el" && <GuideSections sections={SECTIONS} />}

      <div className="guide">
        {groups.map((group) => (
          <section key={group.path}>
            <h2 className="article__h2">
              <Link href={group.path}>{group.label}</Link>
            </h2>
            <ul className="guide__list">
              {group.articles.map((article) => (
                <li key={article.id}>
                  <Link href={`${group.path}/${article.slug}`} className="guide__link">
                    {article.title}
                  </Link>
                  {year(article) && !article.title.includes(year(article)) && ` (${year(article)})`}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </Section>
  );
}
