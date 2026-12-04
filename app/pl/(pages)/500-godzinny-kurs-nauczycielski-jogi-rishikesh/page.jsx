// Polish 500-hour course page — served at /pl/500-godzinny-kurs-nauczycielski-jogi-rishikesh.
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
const renderedContent = () => withBatchTable(rawContent, "500", "pl");

const PL = "/pl/500-godzinny-kurs-nauczycielski-jogi-rishikesh/";
const EN = "/500-hour-yoga-teacher-training-course-rishikesh/";

const sections = [
  { label: "Wprowadzenie", target: "top" },
  { label: "Ceny", target: "course-glance" },
  { label: "Przedmioty", target: "curriculum" },
  { label: "Rytm dnia", target: "daily-rhythm" },
  { label: "Zaplecze", target: "amenities" },
  { label: "Zakwaterowanie", target: "accommodation" },
  { label: "Nauczyciele", target: "your-teachers" },
  { label: "Okolica", target: "finding-us" },
  { label: "Kontakt", target: "begin" }
];

export const metadata = {
  title: "500-Godzinny Kurs Nauczycielski Jogi w Riszikeś | Adhiroha",
  description:
    "500-godzinny kurs nauczycielski jogi w Riszikeś w szkole zarejestrowanej w Yoga Alliance. 60 dni, od fundamentu po poziom zaawansowany, pobyt w himalajskiej szkole, wszystkie posiłki i wycieczki w cenie.",
  alternates: {
    canonical: PL,
    languages: hreflangFor(EN),
  },
  openGraph: {
    type: "website",
    siteName: "Adhiroha Yoga School",
    locale: "pl_PL",
    url: `${SITE}${PL}`,
    title: "500-Godzinny Kurs Nauczycielski Jogi w Riszikeś | Adhiroha",
    description:
      "500-godzinny kurs nauczycielski jogi w Riszikeś w szkole zarejestrowanej w Yoga Alliance. 60 dni, od fundamentu po poziom zaawansowany, pobyt w himalajskiej szkole, wszystkie posiłki i wycieczki w cenie.",
    images: [{ url: "/img/adhiroha-og.jpg", width: 1200, height: 630, alt: "Adhiroha Yoga School" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "500-Godzinny Kurs Nauczycielski Jogi w Riszikeś | Adhiroha",
    description: "500-godzinny kurs nauczycielski jogi w Riszikeś w szkole zarejestrowanej w Yoga Alliance. 60 dni, od fundamentu po poziom zaawansowany, pobyt w himalajskiej szkole, wszystkie posiłki i wycieczki w cenie.",
    images: ["/img/adhiroha-og.jpg"],
  },
};

const pageSchema = () => graph(
  ...studentVideoSchemas(),
  courseSchema({
    batches: upcomingBatches("500", 6),
    name: "500-Godzinny Kurs Nauczycielski Jogi w Riszikeś",
    description: metadata.description,
    url: PL,
    price: 2790,
    days: 60,
    styles: "Hatha joga, ashtanga vinyasa, yin, ustawienie, pranajama, medytacja, filozofia jogi, anatomia",
  ...courseFacts("/500-hour-yoga-teacher-training-course-rishikesh/")}),
  faqSchema(extractFaqs(content)),
  breadcrumbSchema([{ name: "500-godzinny kurs nauczycielski jogi", url: PL }])
);

export default function Page() {
  return (
    <div lang="pl">
      <JsonLd data={pageSchema()} />
      <StaticHtml html={renderedContent()} />
      <SectionNav sections={sections} />
      <PageScripts code={scripts} />
    </div>
  );
}
