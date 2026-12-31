import type { Metadata } from "next";

import { Section } from "@/components/section";
import { getRequestLocale } from "@/lib/locale-server";
import { pageMetadata } from "@/lib/seo";

type TermsSection = {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  paragraphsAfterBullets?: string[];
};

const SECTIONS_EL: TermsSection[] = [
  {
    title: "1. Πνευματικά Δικαιώματα",
    paragraphs: [
      "Όλο το περιεχόμενο του Haunted.gr (άρθρα, εικόνες, γραφικά, χάρτες, διαδραστικά στοιχεία, κείμενα) προστατεύεται από την ελληνική και διεθνή νομοθεσία περί πνευματικής ιδιοκτησίας. Η αντιγραφή, αναδημοσίευση, διανομή ή τροποποίηση χωρίς προηγούμενη έγγραφη άδεια απαγορεύεται αυστηρά.",
      "Εξαίρεση αποτελούν τα αποσπάσματα που αναφέρονται σε πηγές, τα οποία παρατίθενται με σεβασμό στους δημιουργούς και όπου είναι δυνατόν, παραπέμπουν σε σύνδεσμο αγοράς των πρωτότυπων έργων.",
    ],
  },
  {
    title: "2. Αποποίηση Ευθύνης",
    paragraphs: [
      "Το περιεχόμενο του Haunted.gr βασίζεται σε ιστορικές πηγές, λαογραφικές καταγραφές, δημοσιευμένα βιβλία και εφημερίδες, καθώς και μαρτυρίες του παρελθόντος. Δεν φέρουμε καμία ευθύνη για την ακρίβεια ή την απόλυτη τεκμηρίωση των πληροφοριών, καθώς μεγάλο μέρος αφορά παραδόσεις, προφορικές αφηγήσεις και μη αποδείξιμα φαινόμενα.",
      "Το Haunted.gr δεν προωθεί ή ενθαρρύνει την πίστη σε μεταφυσικά φαινόμενα, ούτε την υιοθέτηση επικίνδυνων συμπεριφορών που σχετίζονται με αυτά. Η χρήση της πληροφορίας γίνεται αποκλειστικά με ευθύνη του επισκέπτη.",
    ],
  },
  {
    title: "3. Πολιτική για τις Τοποθεσίες του Χάρτη",
    paragraphs: [
      "Ο «Παραφυσικός Χάρτης» της Ελλάδας αποτελεί καλλιτεχνική και λαογραφική απεικόνιση των περιοχών που σχετίζονται με τοπικές παραδόσεις, θρύλους, ιστορίες ή μαρτυρίες μεταφυσικού χαρακτήρα. Δεν πρόκειται για οδηγό επίσκεψης ή σύσταση μετακίνησης σε συγκεκριμένα μέρη.",
      "Το Haunted.gr δεν φέρει καμία ευθύνη για οποιοδήποτε ατύχημα, παραβίαση ή πρόβλημα προκύψει από την επίσκεψη σε τοποθεσίες που αναφέρονται στον χάρτη. Η χρήση του χάρτη γίνεται με αποκλειστική ευθύνη του χρήστη.",
    ],
  },
  {
    title: "4. Υποβολή Περιεχομένου από Χρήστες (μόνο για mobile app)",
    paragraphs: [
      "Η δυνατότητα αποστολής προσωπικών εμπειριών ή ιστοριών από χρήστες θα είναι διαθέσιμη μέσω του επερχόμενου mobile app. Το Haunted.gr διατηρεί το δικαίωμα να εξετάζει, τροποποιεί ή απορρίπτει οποιοδήποτε περιεχόμενο κριθεί:",
    ],
    bullets: ["Ανακριβές", "Παραπλανητικό", "Μη συμβατό με τους σκοπούς της πλατφόρμας"],
    paragraphsAfterBullets: [
      "Η αποστολή περιεχομένου ισοδυναμεί με παραχώρηση άδειας χρήσης και δημοσίευσης στο Haunted.gr, χωρίς οικονομική ή άλλη απαίτηση εκ μέρους του αποστολέα.",
    ],
  },
  {
    title: "5. Περιορισμός Πρόσβασης",
    paragraphs: ["Το Haunted.gr διατηρεί το δικαίωμα να αναστείλει προσωρινά ή μόνιμα την πρόσβαση χρηστών που:"],
    bullets: [
      "Παραβιάζουν τους όρους χρήσης",
      "Χρησιμοποιούν καταχρηστικά τις υπηρεσίες",
      "Επιχειρούν να υπονομεύσουν την ομαλή λειτουργία της πλατφόρμας",
    ],
  },
  {
    title: "6. Τροποποιήσεις Όρων",
    paragraphs: [
      "Το Haunted.gr διατηρεί το δικαίωμα να τροποποιεί οποιονδήποτε από τους παραπάνω όρους χωρίς προηγούμενη ειδοποίηση. Συνιστούμε την τακτική ανασκόπηση αυτής της σελίδας. Η συνέχιση χρήσης της ιστοσελίδας μετά από αλλαγές στους όρους συνεπάγεται την αποδοχή τους.",
    ],
  },
];

const SECTIONS_EN: TermsSection[] = [
  {
    title: "1. Copyright",
    paragraphs: [
      "All content on Haunted.gr (articles, images, graphics, maps, interactive elements, texts) is protected by Greek and international copyright law. Copying, republishing, distributing or modifying it without prior written permission is strictly prohibited.",
      "Excerpts attributed to sources are an exception. They are quoted with respect for their creators and, where possible, link to a page where the original work can be bought.",
    ],
  },
  {
    title: "2. Disclaimer",
    paragraphs: [
      "The content of Haunted.gr is based on historical sources, folklore records, published books and newspapers, and testimonies of the past. We accept no responsibility for the accuracy or complete documentation of the information, since much of it concerns traditions, oral narratives and phenomena that cannot be proven.",
      "Haunted.gr does not promote or encourage belief in metaphysical phenomena, nor the adoption of dangerous behaviour related to them. Visitors use the information entirely at their own risk.",
    ],
  },
  {
    title: "3. Policy on Map Locations",
    paragraphs: [
      "The “Paranormal Map” of Greece is an artistic and folkloric depiction of areas associated with local traditions, legends, stories or testimonies of a metaphysical nature. It is not a visitor guide or a recommendation to travel to specific places.",
      "Haunted.gr accepts no responsibility for any accident, trespass or problem that results from visiting locations shown on the map. The map is used at the user's sole risk.",
    ],
  },
  {
    title: "4. Content Submitted by Users (mobile app only)",
    paragraphs: [
      "Users will be able to send personal experiences or stories through the upcoming mobile app. Haunted.gr reserves the right to review, modify or reject any content judged to be:",
    ],
    bullets: ["Inaccurate", "Misleading", "Incompatible with the purposes of the platform"],
    paragraphsAfterBullets: [
      "Sending content amounts to granting a licence to use and publish it on Haunted.gr, without any financial or other claim by the sender.",
    ],
  },
  {
    title: "5. Restriction of Access",
    paragraphs: ["Haunted.gr reserves the right to suspend, temporarily or permanently, the access of users who:"],
    bullets: [
      "Violate the terms of use",
      "Misuse the services",
      "Attempt to undermine the smooth operation of the platform",
    ],
  },
  {
    title: "6. Changes to the Terms",
    paragraphs: [
      "Haunted.gr reserves the right to modify any of the above terms without prior notice. We recommend reviewing this page regularly. Continued use of the website after changes to the terms implies acceptance of them.",
    ],
  },
];

const META = {
  el: {
    title: "Όροι Χρήσης",
    description: "Διαβάστε τους όρους χρήσης και τις προϋποθέσεις του Haunted.gr.",
  },
  en: {
    title: "Terms of Use",
    description: "Read the terms of use and conditions of Haunted.gr.",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();
  return pageMetadata({ path: "/terms", locale, ...META[locale] });
}

export default async function TermsPage() {
  const locale = await getRequestLocale();
  const sections = locale === "en" ? SECTIONS_EN : SECTIONS_EL;

  return (
    <Section className="container max-w-3xl space-y-12" customPaddings="py-12 lg:py-20">
      <header className="space-y-4 text-center">
        <h1 className="text-4xl font-bold text-n-1">{locale === "en" ? "Terms of Use" : "Όροι Χρήσης & Προϋποθέσεις"}</h1>
        <p className="text-base text-n-3">
          {locale === "en"
            ? "How Haunted.gr operates, its disclaimer and the protection of its community."
            : "Πλαίσιο λειτουργίας, αποποίησης ευθύνης και προστασίας της κοινότητας Haunted.gr."}
        </p>
      </header>

      <div className="space-y-8">
        {sections.map((section) => (
          <section
            key={section.title}
            className="space-y-4 border-b border-n-7 pb-8 last:border-none last:pb-0"
          >
            <h2 className="text-2xl font-semibold text-n-1">{section.title}</h2>
            {section.paragraphs?.map((paragraph, index) => (
              <p key={`p-${index}`} className="text-base leading-7 text-n-3">
                {paragraph}
              </p>
            ))}
            {section.bullets?.length ? (
              <ul className="list-disc space-y-2 pl-6 text-base text-n-3">
                {section.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            ) : null}
            {section.paragraphsAfterBullets?.map((paragraph, index) => (
              <p key={`ap-${index}`} className="text-base leading-7 text-n-3">
                {paragraph}
              </p>
            ))}
          </section>
        ))}
      </div>
    </Section>
  );
}
