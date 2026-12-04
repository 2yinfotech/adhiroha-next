// Swedish 500-hour course page — served at /sv/500-timmars-yogalararutbildning-rishikesh.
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
const renderedContent = () => withBatchTable(rawContent, "500", "sv");

const SV = "/sv/500-timmars-yogalararutbildning-rishikesh/";
const EN = "/500-hour-yoga-teacher-training-course-rishikesh/";

const sections = [
  { label: "Introduktion", target: "top" },
  { label: "Priser", target: "course-glance" },
  { label: "Ämnen", target: "curriculum" },
  { label: "Dagsrytm", target: "daily-rhythm" },
  { label: "Faciliteter", target: "amenities" },
  { label: "Boende", target: "accommodation" },
  { label: "Lärare", target: "your-teachers" },
  { label: "Omgivning", target: "finding-us" },
  { label: "Kontakt", target: "begin" }
];

export const metadata = {
  title: "500-Timmars Yogalärarutbildning i Rishikesh | Adhiroha",
  description:
    "500-timmars yogalärarutbildning i Rishikesh, registrerad hos Yoga Alliance. 60 dagar, från grund till avancerat, boende på en skola i Himalaya, alla måltider och utflykter ingår.",
  alternates: {
    canonical: SV,
    languages: hreflangFor(EN),
  },
  openGraph: {
    type: "website",
    siteName: "Adhiroha Yoga School",
    locale: "sv_SE",
    url: `${SITE}${SV}`,
    title: "500-Timmars Yogalärarutbildning i Rishikesh | Adhiroha",
    description:
      "500-timmars yogalärarutbildning i Rishikesh, registrerad hos Yoga Alliance. 60 dagar, från grund till avancerat, boende på en skola i Himalaya, alla måltider och utflykter ingår.",
    images: [{ url: "/img/adhiroha-og.jpg", width: 1200, height: 630, alt: "Adhiroha Yoga School" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "500-Timmars Yogalärarutbildning i Rishikesh | Adhiroha",
    description: "500-timmars yogalärarutbildning i Rishikesh, registrerad hos Yoga Alliance. 60 dagar, från grund till avancerat, boende på en skola i Himalaya, alla måltider och utflykter ingår.",
    images: ["/img/adhiroha-og.jpg"],
  },
};

const pageSchema = () => graph(
  ...studentVideoSchemas(),
  courseSchema({
    batches: upcomingBatches("500", 6),
    name: "500-Timmars Yogalärarutbildning i Rishikesh",
    description: metadata.description,
    url: SV,
    price: 2790,
    days: 60,
    styles: "Hatha yoga, ashtanga vinyasa, yin, uppriktning, pranayama, meditation, yogafilosofi, anatomi",
  ...courseFacts("/500-hour-yoga-teacher-training-course-rishikesh/")}),
  faqSchema(extractFaqs(content)),
  breadcrumbSchema([{ name: "500-timmars yogalärarutbildning", url: SV }])
);

export default function Page() {
  return (
    <div lang="sv">
      <JsonLd data={pageSchema()} />
      <StaticHtml html={renderedContent()} />
      <SectionNav sections={sections} />
      <PageScripts code={scripts} />
    </div>
  );
}
