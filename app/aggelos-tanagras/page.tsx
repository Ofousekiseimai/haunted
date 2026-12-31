import type { Metadata } from "next";
import Link from "@/components/ui/locale-link";

import { GuideLead, GuideSections } from "@/components/category/collection-guide";
import { Section } from "@/components/section";
import { SectionHeader } from "@/components/section-header";
import { JsonLd, profileJsonLd } from "@/components/seo/json-ld";
import { getAllSubcategories, type Article } from "@/lib/content";
import { getRequestLocale } from "@/lib/locale-server";
import { pageMetadata } from "@/lib/seo";
import { translateSubcategoryLabel } from "@/lib/translations";

const PATH = "/aggelos-tanagras";
const META = {
  el: {
    title: "Άγγελος Τανάγρας: έργο, άρθρα και διαλέξεις",
    description:
      "Ο Άγγελος Τανάγρας, γενικός αρχίατρος του ναυτικού και πρόεδρος της Εταιρείας Ψυχικών Ερευνών: συνεντεύξεις, άρθρα και πειράματα από τον Τύπο, 1924–1959.",
  },
  en: {
    title: "Angelos Tanagras: Greek psychical researcher",
    description:
      "Angelos Tanagras, surgeon general of the Greek navy and president of the Greek Society for Psychical Research: interviews, articles and experiments, 1924–1959.",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();
  return pageMetadata({ path: PATH, locale, ...META[locale] });
}

const EPE = "/etaireia-psychikon-ereynon";

// Every statement comes from the record it links to.
const LEAD = {
  el: `Ο Άγγελος Τανάγρας (Ευαγγελίδης) ήταν γενικός αρχίατρος του ναυτικού, πρόεδρος και διευθυντής των πειραμάτων της [Εταιρείας Ψυχικών Ερευνών](${EPE}) στην Αθήνα. Μελέτησε την τηλεπάθεια, τη διόραση και την τηλεκίνηση, και μίλησε γι' αυτές σε διαλέξεις, άρθρα και συνεντεύξεις επί δεκαετίες.`,
  en: `Angelos Tanagras (Evangelidis) was surgeon general of the Greek navy and president and director of experiments of the [Greek Society for Psychical Research](${EPE}) in Athens. He studied telepathy, clairvoyance and telekinesis, and spoke about them in lectures, articles and interviews for decades.`,
};

const SECTIONS = {
  el: [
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
  ],
  en: [
  {
    heading: "The founding of the Greek Society for Psychical Research",
    body: [
      `In a [1928 interview](${EPE}/peiramata/ta-pente-chronia-tis-etaireias-psychikon-ereynon-synenteuxi-tanagra-1928) he recounts how the Society began five years earlier: after three lectures at the Lyceum of Greek Women, he published an appeal to Greek intellectuals together with Pavlos Nirvanas and Kallirroi Parren. From 1925 the Society issued its own journal, and in 1927 Tanagras chaired one of the seven days of the 3rd international congress at the Sorbonne.`,
    ],
  },
  {
    heading: "What he believed about spiritualism and mediums",
    body: [
      `Tanagras was not a spiritualist. In a [letter of 1959](${EPE}/arthra-dialexeis/epistoli-tanagra-1959-psychophysiologia-pnevmatismos) he wrote that spiritualism is “a mere unproven hypothesis” and attributed the phenomena to latent properties of living organisms. He explains the same disagreement in the [1935 interview](/efimerides/pnevmatismos/epikoinonia-me-nekrous-pnevmatismos-psychofysiologia-synentefxi-tanagra-1935) on communication with the dead.`,
      `He warned the public about the [charlatans of spiritualism](${EPE}/arthra-dialexeis/prosexete-tous-agyrtes-tou-pnevmatismou-tanagras-1933), and in 1933 he [called for the police to intervene](${EPE}/arthra-dialexeis/tanagras-zita-epemvasi-astynomias-1933) against fake magicians and unworthy mediums.`,
    ],
  },
  {
    heading: "Experiments, investigations and lectures",
    body: [
      `In 1925 the Society travelled to [Heraklion](${EPE}/erevnes-fainomena/ta-katapliktika-psychika-fainomena-tou-irakleiou-ekstrateia-epe-1925) to examine the phenomena of a house, and Tanagras presented them in a [lecture at the Academy](${EPE}/arthra-dialexeis/to-ektoplasma-tou-irakleiou-dialexi-tanagra-1925). In 1933 he explained the [evil eye](${EPE}/arthra-dialexeis/to-mystirio-tis-vaskanias-ta-mentioum-zontana-radia-tanagras-1933) as psychic energy, and in 1937 he spoke about [psychobolia](${EPE}/arthra-dialexeis/yparchei-psychiki-therapeftiki-energeia-psychovolia-tanagras-1937).`,
      `In 1945 he gave the lecture on [Hitler as a medium](${EPE}/arthra-dialexeis/o-fyrer-itan-mentioum-diaflexi-tanagra-parnassos-1945) at the Parnassos society, and in 1948 he taught about psychical phenomena at the [police academy](${EPE}/peiramata/ta-anatrichiastika-peiramata-methypnotikis-ypovolis-scholi-ypastynomon-1948).`,
    ],
  },
  ],
};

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
          locale,
          ...META[locale],
          person:
            locale === "en"
              ? {
                  name: "Angelos Tanagras",
                  alternateName: ["Angelos Evangelidis", "Άγγελος Τανάγρας"],
                  jobTitle: "President of the Greek Society for Psychical Research",
                }
              : {
                  name: "Άγγελος Τανάγρας",
                  alternateName: ["Άγγελος Ευαγγελίδης", "Angelos Tanagras"],
                  jobTitle: "Πρόεδρος της Εταιρείας Ψυχικών Ερευνών",
                },
        })}
      />
      <SectionHeader
        eyebrow={locale === "en" ? "Greek Society for Psychical Research" : "Εταιρεία Ψυχικών Ερευνών"}
        title={locale === "en" ? "Angelos Tanagras" : "Άγγελος Τανάγρας"}
        description={
          locale === "en"
            ? `${total} records from the press of his time, with source and date.`
            : `${total} τεκμήρια από τον Τύπο της εποχής του, με πηγή και ημερομηνία.`
        }
      />

      <GuideLead text={LEAD[locale]} />
      <GuideSections sections={SECTIONS[locale]} />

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
