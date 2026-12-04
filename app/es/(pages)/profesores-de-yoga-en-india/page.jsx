// Spanish Nuestros profesores page — reuses the English page's CSS/JS unchanged; only the copy differs.
import "../../../(en)/(main)/yoga-teachers-in-india/styles.css";
import content from "./content";
import scripts from "../../../(en)/(main)/yoga-teachers-in-india/scripts";
import PageScripts from "@/components/PageScripts";
import JsonLd from "@/components/JsonLd";
import { graph, breadcrumbSchema, courseSchema, extractFaqs, faqSchema, SITE, teacherSchemas, hreflangFor } from "@/lib/seo";
import StaticHtml from "@/components/StaticHtml";

const ES = "/es/profesores-de-yoga-en-india/";
const EN = "/yoga-teachers-in-india/";

export const metadata = {
  title: "Nuestros Profesores de Yoga en Rishikesh, India | Adhiroha",
  description: "Conoce a los acharyas de yoga de Adhiroha en Rishikesh, cada uno especialista con 9 a 20 años de experiencia en su propia disciplina.",
  alternates: {
    canonical: ES,
    languages: hreflangFor(EN),
  },
  openGraph: {
    type: "website", siteName: "Adhiroha Yoga School", locale: "es_ES", url: `${SITE}${ES}`,
    title: "Nuestros Profesores de Yoga en Rishikesh, India | Adhiroha", description: "Conoce a los acharyas de yoga de Adhiroha en Rishikesh, cada uno especialista con 9 a 20 años de experiencia en su propia disciplina.",
    images: [{ url: "/img/adhiroha-og.jpg", width: 1200, height: 630, alt: "Adhiroha Yoga School" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nuestros Profesores de Yoga en Rishikesh, India | Adhiroha",
    description: "Conoce a los acharyas de yoga de Adhiroha en Rishikesh, cada uno especialista con 9 a 20 años de experiencia en su propia disciplina.",
    images: ["/img/adhiroha-og.jpg"],
  },
};

const pageSchema = graph(
  ...teacherSchemas("es"),
  faqSchema(extractFaqs(content)),
  breadcrumbSchema([{ name: "Nuestros profesores", url: ES }])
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
