// Spanish Formación de profesor de yoga en India page — reuses the English page's CSS/JS unchanged; only the copy differs.
import "../../../(en)/(main)/yoga-teacher-training-course-rishikesh-india/styles.css";
import content from "./content";
import scripts from "../../../(en)/(main)/yoga-teacher-training-course-rishikesh-india/scripts";
import PageScripts from "@/components/PageScripts";
import JsonLd from "@/components/JsonLd";
import { graph, breadcrumbSchema, courseSchema, extractFaqs, faqSchema, SITE, courseFacts, hreflangFor } from "@/lib/seo";
import StaticHtml from "@/components/StaticHtml";

const ES = "/es/formacion-de-profesor-de-yoga-en-india/";
const EN = "/yoga-teacher-training-course-rishikesh-india/";

export const metadata = {
  title: "Formación de profesor de yoga en India | YTTC de 200, 300 y 500 horas en Rishikesh | Adhiroha",
  description: "Formación de profesor de yoga registrada en Yoga Alliance de 200, 300 y 500 horas en Rishikesh, India. Alojamiento incluido y todo incluido.",
  alternates: {
    canonical: ES,
    languages: hreflangFor(EN),
  },
  openGraph: {
    type: "website", siteName: "Adhiroha Yoga School", locale: "es_ES", url: `${SITE}${ES}`,
    title: "Formación de profesor de yoga en India | YTTC de 200, 300 y 500 horas en Rishikesh | Adhiroha", description: "Formación de profesor de yoga registrada en Yoga Alliance de 200, 300 y 500 horas en Rishikesh, India. Alojamiento incluido y todo incluido.",
    images: [{ url: "/img/adhiroha-og.jpg", width: 1200, height: 630, alt: "Adhiroha Yoga School" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Formación de profesor de yoga en India | YTTC de 200, 300 y 500 horas en Rishikesh | Adhiroha",
    description: "Formación de profesor de yoga registrada en Yoga Alliance de 200, 300 y 500 horas en Rishikesh, India. Alojamiento incluido y todo incluido.",
    images: ["/img/adhiroha-og.jpg"],
  },
};

const pageSchema = graph(
  courseSchema({ name: "Formación de profesor de yoga de 200 horas en Rishikesh, India", description: metadata.description, url: ES, price: 1275, days: 24, styles: "Hatha, Ashtanga Vinyasa y Yin yoga" , ...courseFacts("/200-hour-yoga-teacher-training-course-rishikesh/")}),
  courseSchema({ name: "Formación de profesor de yoga de 300 horas en Rishikesh, India", description: metadata.description, url: ES, price: 1500, days: 30, styles: "Asana avanzado, pranayama, filosofía" , ...courseFacts("/300-hour-yoga-teacher-training-course-rishikesh/")}),
  courseSchema({ name: "Formación de profesor de yoga de 500 horas en Rishikesh, India", description: metadata.description, url: ES, price: 2790, days: 60, styles: "Hatha, Ashtanga Vinyasa, asana avanzado" , ...courseFacts("/500-hour-yoga-teacher-training-course-rishikesh/")}),
  faqSchema(extractFaqs(content)),
  breadcrumbSchema([{ name: "Formación de profesor de yoga en India", url: ES }])
);

export default function Page() {
  return (
    <div lang="es">
      <JsonLd data={pageSchema} />
      <StaticHtml html={content} />
      <PageScripts code={scripts} />
    </div>
  );
}
