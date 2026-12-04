// Dutch 500-hour course page — served at /nl/500-uur-yoga-docentenopleiding-rishikesh.
// Reuses the English course page's stylesheet and script unchanged; only the copy differs.
import "../../../(en)/(main)/500-hour-yoga-teacher-training-course-rishikesh/styles.css";
import rawContent from "./content";
import { withBatchTable, upcomingBatches } from "@/lib/batches";
import scripts from "../../../(en)/(main)/500-hour-yoga-teacher-training-course-rishikesh/scripts";
import PageScripts from "@/components/PageScripts";
import SectionNav from "@/components/SectionNav";
import JsonLd from "@/components/JsonLd";
import { graph, breadcrumbSchema, courseSchema, extractFaqs, faqSchema, SITE, courseFacts, studentVideoSchemas, hreflangFor } from "@/lib/seo";
import StaticHtml from "@/components/StaticHtml";

// The batch table is rendered here, not by scripts.js after load, so the
// dates are in the HTML. Revalidated daily so the months roll forward.
export const revalidate = 86400;
const content = rawContent;
const renderedContent = () => withBatchTable(rawContent, "500", "nl");

const NL = "/nl/500-uur-yoga-docentenopleiding-rishikesh/";
const EN = "/500-hour-yoga-teacher-training-course-rishikesh/";

const sections = [
  { label: "Introductie", target: "top" },
  { label: "Prijzen", target: "course-glance" },
  { label: "Vakken", target: "curriculum" },
  { label: "Dagritme", target: "daily-rhythm" },
  { label: "Voorzieningen", target: "amenities" },
  { label: "Verblijf", target: "accommodation" },
  { label: "Docenten", target: "your-teachers" },
  { label: "Omgeving", target: "finding-us" },
  { label: "Contact", target: "begin" }
];

export const metadata = {
  title: "500-Uur Yoga-docentenopleiding in Rishikesh | Adhiroha",
  description:
    "500-uur yoga-docentenopleiding in Rishikesh, geregistreerd bij Yoga Alliance. 60 dagen, van fundament tot gevorderd, verblijf op een yogaschool in de Himalaya, alle maaltijden en uitstapjes inbegrepen.",
  alternates: {
    canonical: NL,
    languages: hreflangFor(EN),
  },
  openGraph: {
    type: "website",
    siteName: "Adhiroha Yoga School",
    locale: "nl_NL",
    url: `${SITE}${NL}`,
    title: "500-Uur Yoga-docentenopleiding in Rishikesh | Adhiroha",
    description:
      "500-uur yoga-docentenopleiding in Rishikesh, geregistreerd bij Yoga Alliance. 60 dagen, van fundament tot gevorderd, verblijf op een yogaschool in de Himalaya, alle maaltijden en uitstapjes inbegrepen.",
    images: [{ url: "/img/adhiroha-og.jpg", width: 1200, height: 630, alt: "Adhiroha Yoga School" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "500-Uur Yoga-docentenopleiding in Rishikesh | Adhiroha",
    description: "500-uur yoga-docentenopleiding in Rishikesh, geregistreerd bij Yoga Alliance. 60 dagen, van fundament tot gevorderd, verblijf op een yogaschool in de Himalaya, alle maaltijden en uitstapjes inbegrepen.",
    images: ["/img/adhiroha-og.jpg"],
  },
};

const pageSchema = () => graph(
  ...studentVideoSchemas(),
  courseSchema({
    batches: upcomingBatches("500", 6),
    name: "500-Uur Yoga-docentenopleiding in Rishikesh",
    description: metadata.description,
    url: NL,
    price: 2790,
    days: 60,
    styles: "Hatha yoga, ashtanga vinyasa, yin, uitlijning, pranayama, meditatie, yogafilosofie, anatomie",
  ...courseFacts("/500-hour-yoga-teacher-training-course-rishikesh/")}),
  faqSchema(extractFaqs(content)),
  breadcrumbSchema([{ name: "500-uur yoga-docentenopleiding", url: NL }])
);

export default function Page() {
  return (
    <div lang="nl">
      <JsonLd data={pageSchema()} />
      <StaticHtml html={renderedContent()} />
      <SectionNav sections={sections} />
      <PageScripts code={scripts} />
    </div>
  );
}
