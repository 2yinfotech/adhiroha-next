// German 200-hour course page — served at /de/200-stunden-yogalehrer-ausbildung-rishikesh.
// Reuses the English course page's stylesheet and script unchanged; only the copy differs.
import "../../../(en)/(main)/200-hour-yoga-teacher-training-course-rishikesh/styles.css";
import rawContent from "./content";
import { withBatchTable, upcomingBatches } from "@/lib/batches";
import scripts from "../../../(en)/(main)/200-hour-yoga-teacher-training-course-rishikesh/scripts";
import PageScripts from "@/components/PageScripts";
import SectionNav from "@/components/SectionNav";
import JsonLd from "@/components/JsonLd";
import { graph, breadcrumbSchema, courseSchema, extractFaqs, faqSchema, SITE, courseFacts, studentVideoSchemas, hreflangFor } from "@/lib/seo";
import StaticHtml from "@/components/StaticHtml";

// The batch table is rendered here, not by scripts.js after load, so the
// dates are in the HTML. Revalidated daily so the months roll forward.
export const revalidate = 86400;
const content = rawContent;
const renderedContent = () => withBatchTable(rawContent, "200", "de");

const DE = "/de/200-stunden-yogalehrer-ausbildung-rishikesh/";
const EN = "/200-hour-yoga-teacher-training-course-rishikesh/";

const sections = [
  { label: "Einführung", target: "top" },
  { label: "Gebühren", target: "course-glance" },
  { label: "Fächer", target: "curriculum" },
  { label: "Tagesablauf", target: "daily-rhythm" },
  { label: "Ausstattung", target: "amenities" },
  { label: "Unterkunft", target: "accommodation" },
  { label: "Lehrer", target: "your-teachers" },
  { label: "Umgebung", target: "finding-us" },
  { label: "Kontakt", target: "begin" }
];

export const metadata = {
  title: "200-Stunden Yogalehrer-Ausbildung in Rishikesh | Adhiroha",
  description:
    "Bei Yoga Alliance registrierte 200-Stunden Yogalehrer-Ausbildung in Rishikesh. 24 Tage, kleine Gruppen, Schule im Himalaya, alle Mahlzeiten und Ausflüge inklusive.",
  alternates: {
    canonical: DE,
    languages: hreflangFor(EN),
  },
  openGraph: {
    type: "website",
    siteName: "Adhiroha Yoga School",
    locale: "de_DE",
    url: `${SITE}${DE}`,
    title: "200-Stunden Yogalehrer-Ausbildung in Rishikesh | Adhiroha",
    description:
      "Bei Yoga Alliance registrierte 200-Stunden Yogalehrer-Ausbildung in Rishikesh. 24 Tage, kleine Gruppen, Schule im Himalaya, alle Mahlzeiten und Ausflüge inklusive.",
    images: [{ url: "/img/adhiroha-og.jpg", width: 1200, height: 630, alt: "Adhiroha Yoga School" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "200-Stunden Yogalehrer-Ausbildung in Rishikesh | Adhiroha",
    description: "Bei Yoga Alliance registrierte 200-Stunden Yogalehrer-Ausbildung in Rishikesh. 24 Tage, kleine Gruppen, Schule im Himalaya, alle Mahlzeiten und Ausflüge inklusive.",
    images: ["/img/adhiroha-og.jpg"],
  },
};

const pageSchema = () => graph(
  ...studentVideoSchemas(),
  courseSchema({
    batches: upcomingBatches("200", 6),
    name: "200-Stunden Yogalehrer-Ausbildung in Rishikesh",
    description: metadata.description,
    url: DE,
    price: 1275,
    days: 24,
    styles: "Hatha Yoga, Ashtanga Vinyasa, Pranayama, Meditation, Yoga-Philosophie, Anatomie, Unterrichtsmethodik",
  ...courseFacts("/200-hour-yoga-teacher-training-course-rishikesh/")}),
  faqSchema(extractFaqs(content)),
  breadcrumbSchema([{ name: "200-Stunden Yogalehrer-Ausbildung", url: DE }])
);

export default function Page() {
  return (
    <div lang="de">
      <JsonLd data={pageSchema()} />
      <StaticHtml html={renderedContent()} />
      <SectionNav sections={sections} />
      <PageScripts code={scripts} />
    </div>
  );
}
