import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Section } from "@/components/section";
import { SectionHeader } from "@/components/section-header";
import { getRequestLocale } from "@/lib/locale-server";

const META = {
  el: {
    title: "Βιβλία λαογραφίας και παραφυσικού",
    description:
      "Όλα τα βιβλία που ξεχωρίσαμε για λαογραφικά μυθιστορήματα, ερευνητικές εκδόσεις και σκοτεινή φαντασία.",
  },
  en: {
    title: "Books on Greek folklore and the paranormal",
    description:
      "Selected books on Greek folklore and the paranormal: folklore novels, research and dark fantasy.",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();
  return {
    ...pageMetadata({ path: "/vivlia", locale, ...META[locale] }),
    // "Coming soon" is not worth a search result. When the catalogue is ready,
    // delete this line and put /vivlia back in app/sitemap.ts.
    robots: { index: false, follow: true },
  };
}

export default async function BooksIndexPage() {
  const locale = await getRequestLocale();
  const copy =
    locale === "en"
      ? {
          eyebrow: "Books",
          title: "All Books",
          description: "Coming soon. We’re preparing a full catalogue of books.",
          note: "The books section will return with curated folklore novels, research, and dark fantasy.",
        }
      : {
          eyebrow: "Βιβλία",
          title: "Όλα τα βιβλία",
          description: "Έρχεται σύντομα. Ετοιμάζουμε έναν πλήρη κατάλογο βιβλίων.",
          note: "Η ενότητα βιβλίων ετοιμάζεται με επιλεγμένα λαογραφικά μυθιστορήματα, έρευνες και σκοτεινή φαντασία.",
        };

  return (
    <Section className="container space-y-12" customPaddings="py-12 lg:py-20">
      <SectionHeader
        eyebrow={copy.eyebrow}
        title={copy.title}
        description={copy.description}
      />
      <div className="rounded-2xl border surface-border surface-card p-6 text-secondary">
        {copy.note}
      </div>
    </Section>
  );
}
