// Danish 200-hour course page — served at /da/200-timers-yogalaereruddannelse-rishikesh.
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
const renderedContent = () => withBatchTable(rawContent, "200", "da");

const DA = "/da/200-timers-yogalaereruddannelse-rishikesh/";
const EN = "/200-hour-yoga-teacher-training-course-rishikesh/";

const sections = [
  { label: "Introduktion", target: "top" },
  { label: "Priser", target: "course-glance" },
  { label: "Fag", target: "curriculum" },
  { label: "Dagsrytme", target: "daily-rhythm" },
  { label: "Faciliteter", target: "amenities" },
  { label: "Indkvartering", target: "accommodation" },
  { label: "Undervisere", target: "your-teachers" },
  { label: "Omgivelser", target: "finding-us" },
  { label: "Kontakt", target: "begin" }
];

export const metadata = {
  title: "200-timers yogalæreruddannelse i Rishikesh | Adhiroha",
  description:
    "200-timers yogalæreruddannelse i Rishikesh, registreret hos Yoga Alliance. 24 dage, små hold, ophold på en yogaskole i Himalaya, alle måltider og udflugter inkluderet.",
  alternates: {
    canonical: DA,
    languages: hreflangFor(EN),
  },
  openGraph: {
    type: "website",
    siteName: "Adhiroha Yoga School",
    locale: "da_DK",
    url: `${SITE}${DA}`,
    title: "200-timers yogalæreruddannelse i Rishikesh | Adhiroha",
    description:
      "200-timers yogalæreruddannelse i Rishikesh, registreret hos Yoga Alliance. 24 dage, små hold, ophold på en yogaskole i Himalaya, alle måltider og udflugter inkluderet.",
    images: [{ url: "/img/adhiroha-og.jpg", width: 1200, height: 630, alt: "Adhiroha Yoga School" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "200-timers yogalæreruddannelse i Rishikesh | Adhiroha",
    description: "200-timers yogalæreruddannelse i Rishikesh, registreret hos Yoga Alliance. 24 dage, små hold, ophold på en yogaskole i Himalaya, alle måltider og udflugter inkluderet.",
    images: ["/img/adhiroha-og.jpg"],
  },
};

// Structured data for this page — Course/FAQ/breadcrumbs so the listing
// can earn rich results. FAQs are parsed from the page's own markup.
const pageSchema = () => graph(
  ...studentVideoSchemas(),
  courseSchema({
    batches: upcomingBatches("200", 6),
    name: "200-timers yogalæreruddannelse i Rishikesh",
    description: metadata.description,
    url: DA,
    price: 1275,
    days: 24,
    styles: "Hatha yoga, ashtanga vinyasa, pranayama, meditation, yogafilosofi, anatomi, undervisningsmetodik",
  ...courseFacts("/200-hour-yoga-teacher-training-course-rishikesh/")}),
  faqSchema(extractFaqs(content)),
  breadcrumbSchema([{ name: "200-timers yogalæreruddannelse", url: DA }])
);

export default function Page() {
  return (
    <div lang="da">
      <JsonLd data={pageSchema()} />
      <StaticHtml html={renderedContent()} />
      <SectionNav sections={sections} />
      <PageScripts code={scripts} />
    </div>
  );
}
