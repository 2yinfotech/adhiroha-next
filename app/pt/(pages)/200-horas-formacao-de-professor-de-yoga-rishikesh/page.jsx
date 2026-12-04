// Portuguese 200-hour course page — served at /pt/200-horas-formacao-de-professor-de-yoga-rishikesh.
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
const renderedContent = () => withBatchTable(rawContent, "200", "pt");

const PT = "/pt/200-horas-formacao-de-professor-de-yoga-rishikesh/";
const EN = "/200-hour-yoga-teacher-training-course-rishikesh/";

const sections = [
  { label: "Introdução", target: "top" },
  { label: "Valores", target: "course-glance" },
  { label: "Matérias", target: "curriculum" },
  { label: "Ritmo do dia", target: "daily-rhythm" },
  { label: "Estrutura", target: "amenities" },
  { label: "Acomodação", target: "accommodation" },
  { label: "Professores", target: "your-teachers" },
  { label: "Arredores", target: "finding-us" },
  { label: "Contato", target: "begin" }
];

export const metadata = {
  title: "Formação de Professor de Yoga de 200 Horas em Rishikesh",
  description:
    "Formação de professor de yoga de 200 horas em Rishikesh, registrada na Yoga Alliance. 24 dias, turmas pequenas, hospedagem em escola no Himalaia, todas as refeições e passeios inclusos.",
  alternates: {
    canonical: PT,
    languages: hreflangFor(EN),
  },
  openGraph: {
    type: "website",
    siteName: "Adhiroha Yoga School",
    locale: "pt_BR",
    url: `${SITE}${PT}`,
    title: "Formação de Professor de Yoga de 200 Horas em Rishikesh | Adhiroha",
    description:
      "Formação de professor de yoga de 200 horas em Rishikesh, registrada na Yoga Alliance. 24 dias, turmas pequenas, hospedagem em escola no Himalaia, todas as refeições e passeios inclusos.",
    images: [{ url: "/img/adhiroha-og.jpg", width: 1200, height: 630, alt: "Adhiroha Yoga School" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Formação de Professor de Yoga de 200 Horas em Rishikesh | Adhiroha",
    description: "Formação de professor de yoga de 200 horas em Rishikesh, registrada na Yoga Alliance. 24 dias, turmas pequenas, hospedagem em escola no Himalaia, todas as refeições e passeios inclusos.",
    images: ["/img/adhiroha-og.jpg"],
  },
};

// Structured data for this page — Course/FAQ/breadcrumbs so the listing
// can earn rich results. FAQs are parsed from the page's own markup.
const pageSchema = () => graph(
  ...studentVideoSchemas(),
  courseSchema({
    batches: upcomingBatches("200", 6),
    name: "Formação de Professor de Yoga de 200 Horas em Rishikesh",
    description: metadata.description,
    url: PT,
    price: 1275,
    days: 24,
    styles: "Hatha Yoga, Ashtanga Vinyasa, pranayama, meditação, filosofia do yoga, anatomia, metodologia de ensino",
  ...courseFacts("/200-hour-yoga-teacher-training-course-rishikesh/")}),
  faqSchema(extractFaqs(content)),
  breadcrumbSchema([{ name: "Formação de professor de yoga de 200 horas", url: PT }])
);

export default function Page() {
  return (
    <div lang="pt">
      <JsonLd data={pageSchema()} />
      <StaticHtml html={renderedContent()} />
      <SectionNav sections={sections} />
      <PageScripts code={scripts} />
    </div>
  );
}
