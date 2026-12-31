import type { Metadata } from "next";

import { Section } from "@/components/section";
import { getRequestLocale } from "@/lib/locale-server";
import { pageMetadata } from "@/lib/seo";

type PrivacySection = {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  footerNote?: string;
  paragraphsAfterBullets?: string[];
};

const SECTIONS_EL: PrivacySection[] = [
  {
    title: "1. Τι Δεδομένα Συλλέγουμε",
    paragraphs: [
      "Κατά την επίσκεψή σας στην ιστοσελίδα ή τη χρήση της mobile εφαρμογής μας, ενδέχεται να συλλέγονται:",
    ],
    bullets: [
      "Διεύθυνση IP",
      "Πληροφορίες συσκευής και browser",
      "Cookies και παρόμοιες τεχνολογίες",
      "Τοποθεσία (μόνο με ρητή άδεια)",
      "Φόρμες υποβολής εμπειριών ή επαφής",
      "Ανώνυμα στατιστικά χρήσης",
    ],
    paragraphsAfterBullets: [
      "Δεν συλλέγουμε ποτέ δεδομένα ευαίσθητου χαρακτήρα όπως τραπεζικές πληροφορίες, αριθμούς ταυτότητας ή υγειονομικά στοιχεία.",
    ],
  },
  {
    title: "2. Χρήση Δεδομένων",
    paragraphs: ["Τα δεδομένα που συλλέγουμε χρησιμοποιούνται αποκλειστικά για:"],
    bullets: [
      "Ανάλυση επισκεψιμότητας",
      "Βελτιστοποίηση εμπειρίας χρήστη",
      "Λειτουργία βασικών χαρακτηριστικών",
      "Διαχείριση υποβολών περιεχομένου",
    ],
    paragraphsAfterBullets: ["Δεν πουλάμε, ενοικιάζουμε ή μεταβιβάζουμε δεδομένα σε τρίτους."],
  },
  {
    title: "3. Cookies",
    paragraphs: ["Χρησιμοποιούμε cookies για:"],
    bullets: ["Λειτουργικότητα του site", "Ανάλυση (Google Analytics)", "Γεωεντοπισμό (με άδεια)"],
    paragraphsAfterBullets: ["Μπορείτε να ρυθμίσετε τον browser σας ώστε να απορρίπτει cookies."],
  },
  {
    title: "4. Τοποθεσία Χρήστη",
    paragraphs: [
      "Η εφαρμογή ζητά πρόσβαση στην τοποθεσία σας μόνο με ρητή άδεια. Τα δεδομένα τοποθεσίας:",
    ],
    bullets: [
      "Χρησιμοποιούνται τοπικά στη συσκευή",
      "Δεν αποθηκεύονται στους servers μας",
      "Δεν κοινοποιούνται σε τρίτους",
    ],
  },
  {
    title: "5. Υποβολή Περιεχομένου",
    paragraphs: ["Όταν υποβάλλετε περιεχόμενο:"],
    bullets: [
      "Χρησιμοποιούμε μόνο τα απαραίτητα δεδομένα",
      "Διατηρούμε δικαίωμα δημοσίευσης",
      "Προστατεύουμε τα προσωπικά σας στοιχεία",
    ],
  },
  {
    title: "6. Αποθήκευση και Ασφάλεια",
    paragraphs: ["Χρησιμοποιούμε:"],
    bullets: ["Ασφαλείς servers", "Σύγχρονη κρυπτογράφηση", "Firewall προστασία"],
  },
  {
    title: "7. Δικαιώματα Χρηστών",
    paragraphs: ["Έχετε δικαίωμα να:"],
    bullets: ["Προβάλετε τα δεδομένα σας", "Ενημερώσετε ή διορθώσετε", "Διαγράψετε"],
  },
  {
    title: "8. Τρίτοι Πάροχοι",
    paragraphs: ["Χρησιμοποιούμε υπηρεσίες όπως:"],
    bullets: ["Google Analytics", "Cloudflare", "Vercel"],
    paragraphsAfterBullets: ["Κάθε πάροχος έχει τη δική του πολιτική απορρήτου."],
  },
  {
    title: "9. Αλλαγές στην Πολιτική",
    paragraphs: ["Διατηρούμε το δικαίωμα τροποποιήσεων. Τελευταία ενημέρωση:"],
    footerNote: "Μάιος 2025",
  },
];

const SECTIONS_EN: PrivacySection[] = [
  {
    title: "1. What Data We Collect",
    paragraphs: ["When you visit the website or use our mobile app, the following may be collected:"],
    bullets: [
      "IP address",
      "Device and browser information",
      "Cookies and similar technologies",
      "Location (only with explicit permission)",
      "Contact forms and submitted experiences",
      "Anonymous usage statistics",
    ],
    paragraphsAfterBullets: [
      "We never collect sensitive data such as bank details, identity card numbers or health information.",
    ],
  },
  {
    title: "2. Use of Data",
    paragraphs: ["The data we collect is used only for:"],
    bullets: [
      "Traffic analysis",
      "Improving the user experience",
      "Operating basic features",
      "Managing content submissions",
    ],
    paragraphsAfterBullets: ["We do not sell, rent or transfer data to third parties."],
  },
  {
    title: "3. Cookies",
    paragraphs: ["We use cookies for:"],
    bullets: ["Site functionality", "Analytics (Google Analytics)", "Geolocation (with permission)"],
    paragraphsAfterBullets: ["You can set your browser to reject cookies."],
  },
  {
    title: "4. User Location",
    paragraphs: ["The app asks for access to your location only with explicit permission. Location data:"],
    bullets: ["Is used locally on the device", "Is not stored on our servers", "Is not shared with third parties"],
  },
  {
    title: "5. Submitting Content",
    paragraphs: ["When you submit content:"],
    bullets: ["We use only the necessary data", "We retain the right to publish it", "We protect your personal details"],
  },
  {
    title: "6. Storage and Security",
    paragraphs: ["We use:"],
    bullets: ["Secure servers", "Modern encryption", "Firewall protection"],
  },
  {
    title: "7. User Rights",
    paragraphs: ["You have the right to:"],
    bullets: ["View your data", "Update or correct it", "Delete it"],
  },
  {
    title: "8. Third-Party Providers",
    paragraphs: ["We use services such as:"],
    bullets: ["Google Analytics", "Cloudflare", "Vercel"],
    paragraphsAfterBullets: ["Each provider has its own privacy policy."],
  },
  {
    title: "9. Changes to the Policy",
    paragraphs: ["We reserve the right to make changes. Last updated:"],
    footerNote: "May 2025",
  },
];

const META = {
  el: {
    title: "Πολιτική Απορρήτου",
    description: "Διαβάστε την πολιτική απορρήτου και προστασίας δεδομένων του Haunted.gr.",
  },
  en: {
    title: "Privacy Policy",
    description: "Read the privacy and data protection policy of Haunted.gr.",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();
  return pageMetadata({ path: "/privacy", locale, ...META[locale] });
}

export default async function PrivacyPage() {
  const locale = await getRequestLocale();
  const sections = locale === "en" ? SECTIONS_EN : SECTIONS_EL;

  return (
    <Section className="container max-w-3xl space-y-12" customPaddings="py-12 lg:py-20">
      <header className="space-y-4 text-center">
        <h1 className="text-4xl font-bold text-n-1">{locale === "en" ? "Privacy Policy" : "Πολιτική Απορρήτου"}</h1>
        <p className="text-base text-n-3">
          {locale === "en"
            ? "We make sure that the data of the Haunted.gr community is handled with responsibility, transparency and respect."
            : "Διασφαλίζουμε ότι τα δεδομένα της κοινότητας Haunted.gr αντιμετωπίζονται με υπευθυνότητα, διαφάνεια και σεβασμό."}
        </p>
      </header>

      <div className="space-y-8">
        <section className="space-y-4 border-b border-n-7 pb-8">
          <p className="text-base leading-7 text-n-3">
            {locale === "en"
              ? "The protection of your personal data is extremely important to us. At Haunted.gr we are committed to making sure that any information collected through the website or our apps is used responsibly, transparently and with respect for your privacy."
              : "Η προστασία των προσωπικών σας δεδομένων είναι εξαιρετικά σημαντική για εμάς. Στο Haunted.gr δεσμευόμαστε να διασφαλίζουμε ότι κάθε πληροφορία που συλλέγεται μέσω της ιστοσελίδας ή των εφαρμογών μας χρησιμοποιείται με υπευθυνότητα, διαφάνεια και με σεβασμό προς την ιδιωτικότητά σας."}
          </p>
        </section>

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
            {section.footerNote && (
              <p className="text-center text-sm uppercase tracking-[0.24em] text-n-4">
                {section.footerNote}
              </p>
            )}
          </section>
        ))}
      </div>
    </Section>
  );
}
