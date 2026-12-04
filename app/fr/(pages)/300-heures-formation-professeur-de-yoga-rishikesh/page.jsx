// French Formation de professeur de yoga de 300 heures à Rishikesh — reuses the English course dir's CSS/JS unchanged; only the copy differs.
import "../../../(en)/(main)/300-hour-yoga-teacher-training-course-rishikesh/styles.css";
import rawContent from "./content";
import { withBatchTable, upcomingBatches } from "@/lib/batches";
import scripts from "../../../(en)/(main)/300-hour-yoga-teacher-training-course-rishikesh/scripts";
import PageScripts from "@/components/PageScripts";
import SectionNav from "@/components/SectionNav";
import JsonLd from "@/components/JsonLd";
import { graph, breadcrumbSchema, courseSchema, extractFaqs, faqSchema, SITE, courseFacts, studentVideoSchemas, hreflangFor } from "@/lib/seo";
import StaticHtml from "@/components/StaticHtml";

// The batch table is rendered here, not by scripts.js after load, so the
// dates are in the HTML. Revalidated daily so the months roll forward.
export const revalidate = 86400;
const content = rawContent;
const renderedContent = () => withBatchTable(rawContent, "300", "fr");

const FR = "/fr/300-heures-formation-professeur-de-yoga-rishikesh/";
const EN = "/300-hour-yoga-teacher-training-course-rishikesh/";

const sections = [
  { label: "Introduction", target: "top" },
  { label: "Tarifs", target: "course-glance" },
  { label: "Matières", target: "curriculum" },
  { label: "Programme quotidien", target: "daily-rhythm" },
  { label: "Équipements", target: "amenities" },
  { label: "Hébergement", target: "accommodation" },
  { label: "Professeurs", target: "your-teachers" },
  { label: "Environs", target: "finding-us" },
  { label: "Contact", target: "begin" }
];

export const metadata = {
  title: "Formation de professeur de yoga de 300 heures à Rishikesh",
  description: "Approfondis ta pratique avec notre formation de professeur de yoga de 300 heures à Rishikesh. 30 jours d’asana avancé, pranayama et philosophie dans une école Yoga Alliance.",
  alternates: {
    canonical: FR,
    languages: hreflangFor(EN),
  },
  openGraph: {
    type: "website", siteName: "Adhiroha Yoga School", locale: "fr_FR", url: `${SITE}${FR}`,
    title: "Formation de professeur de yoga de 300 heures à Rishikesh | Adhiroha", description: "Approfondis ta pratique avec notre formation de professeur de yoga de 300 heures à Rishikesh. 30 jours d’asana avancé, pranayama et philosophie dans une école Yoga Alliance.",
    images: [{ url: "/img/adhiroha-og.jpg", width: 1200, height: 630, alt: "Adhiroha Yoga School" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Formation de professeur de yoga de 300 heures à Rishikesh | Adhiroha",
    description: "Approfondis ta pratique avec notre formation de professeur de yoga de 300 heures à Rishikesh. 30 jours d’asana avancé, pranayama et philosophie dans une école Yoga Alliance.",
    images: ["/img/adhiroha-og.jpg"],
  },
};

const pageSchema = () => graph(
  ...studentVideoSchemas(),
  courseSchema({
    batches: upcomingBatches("300", 6), name: "Formation de professeur de yoga de 300 heures à Rishikesh", description: metadata.description, url: FR, price: 1500, days: 30, styles: "Asana avancé, pranayama, kriya, philosophie du yoga, anatomie, méthodologie d’enseignement avancée" , ...courseFacts("/300-hour-yoga-teacher-training-course-rishikesh/")}),
  faqSchema(extractFaqs(content)),
  breadcrumbSchema([{ name: "Formation de professeur de yoga de 300 heures", url: FR }])
);

export default function Page() {
  return (
    <div lang="fr">
      <JsonLd data={pageSchema()} />
      <StaticHtml html={renderedContent()} />
      <SectionNav sections={sections} />
      <PageScripts code={scripts} />
    </div>
  );
}
