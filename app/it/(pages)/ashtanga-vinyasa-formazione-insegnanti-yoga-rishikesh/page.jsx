// Italian Ashtanga & Vinyasa Yoga Teacher Training in Rishikesh — reuses the English course dir's CSS/JS unchanged.
import "../../../(en)/(main)/ashtanga-teacher-training-course-rishikesh/styles.css";
import content from "./content";
import scripts from "../../../(en)/(main)/ashtanga-teacher-training-course-rishikesh/scripts";
import PageScripts from "@/components/PageScripts";
import SectionNav from "@/components/SectionNav";
import JsonLd from "@/components/JsonLd";
import { graph, breadcrumbSchema, courseSchema, extractFaqs, faqSchema, SITE, courseFacts, studentVideoSchemas, hreflangFor } from "@/lib/seo";
import StaticHtml from "@/components/StaticHtml";

const IT = "/it/ashtanga-vinyasa-formazione-insegnanti-yoga-rishikesh/";
const EN = "/ashtanga-teacher-training-course-rishikesh/";

const sections = [
  { label: "Introduzione", target: "top" },
  { label: "Tariffe", target: "course-glance" },
  { label: "Materie", target: "curriculum" },
  { label: "Il Ritmo Giornaliero", target: "daily-rhythm" },
  { label: "Strutture", target: "amenities" },
  { label: "Alloggio", target: "accommodation" },
  { label: "Insegnanti", target: "your-teachers" },
  { label: "Dintorni", target: "finding-us" },
  { label: "Contattaci", target: "begin" }
];

export const metadata = {
  title: "Formazione Insegnanti di Yoga Ashtanga a Rishikesh | Adhiroha",
  description: "Impara la serie primaria e il sequencing vinyasa nella nostra formazione insegnanti di yoga Ashtanga di 14 giorni a Rishikesh, tra le pendici himalayane di Upper Tapovan.",
  alternates: {
    canonical: IT,
    languages: hreflangFor(EN),
  },
  openGraph: {
    type: "website", siteName: "Adhiroha Yoga School", locale: "it_IT", url: `${SITE}${IT}`,
    title: "Formazione Insegnanti di Yoga Ashtanga a Rishikesh | Adhiroha", description: "Impara la serie primaria e il sequencing vinyasa nella nostra formazione insegnanti di yoga Ashtanga di 14 giorni a Rishikesh, tra le pendici himalayane di Upper Tapovan.",
    images: [{ url: "/img/adhiroha-og.jpg", width: 1200, height: 630, alt: "Adhiroha Yoga School" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Formazione Insegnanti di Yoga Ashtanga a Rishikesh | Adhiroha",
    description: "Impara la serie primaria e il sequencing vinyasa nella nostra formazione insegnanti di yoga Ashtanga di 14 giorni a Rishikesh, tra le pendici himalayane di Upper Tapovan.",
    images: ["/img/adhiroha-og.jpg"],
  },
};

const pageSchema = graph(
  ...studentVideoSchemas(),
  courseSchema({ name: "Formazione Insegnanti di Yoga Ashtanga & Vinyasa a Rishikesh", description: metadata.description, url: IT, price: 790, days: 14, styles: "Serie primaria Ashtanga, sequenze vinyasa, pranayama, meditazione" , ...courseFacts("/ashtanga-teacher-training-course-rishikesh/")}),
  faqSchema(extractFaqs(content)),
  breadcrumbSchema([{ name: "Formazione Insegnanti di Yoga Ashtanga & Vinyasa", url: IT }])
);

export default function Page() {
  return (
    <div lang="it">
      <JsonLd data={pageSchema} />
      <StaticHtml html={content} />
      <SectionNav sections={sections} />
      <PageScripts code={scripts} />
    </div>
  );
}
