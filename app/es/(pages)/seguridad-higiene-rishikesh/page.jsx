// Spanish Seguridad e higiene page — reuses the English page's CSS/JS unchanged; only the copy differs.
import "../../../(en)/(main)/safety-hygiene-in-rishikesh/styles.css";
import content from "./content";
import scripts from "../../../(en)/(main)/safety-hygiene-in-rishikesh/scripts";
import PageScripts from "@/components/PageScripts";
import JsonLd from "@/components/JsonLd";
import { graph, breadcrumbSchema, courseSchema, extractFaqs, faqSchema, SITE, hreflangFor } from "@/lib/seo";
import StaticHtml from "@/components/StaticHtml";

const ES = "/es/seguridad-higiene-rishikesh/";
const EN = "/safety-hygiene-in-rishikesh/";

export const metadata = {
  title: "Seguridad e higiene en nuestro ashram de Rishikesh | Adhiroha",
  description: "Cómo Adhiroha en Rishikesh garantiza la seguridad, la higiene y la logística de viaje, especialmente para mujeres que viajan solas. Recogida en el aeropuerto, videovigilancia y más.",
  alternates: {
    canonical: ES,
    languages: hreflangFor(EN),
  },
  openGraph: {
    type: "website", siteName: "Adhiroha Yoga School", locale: "es_ES", url: `${SITE}${ES}`,
    title: "Seguridad e higiene en nuestro ashram de Rishikesh | Adhiroha", description: "Cómo Adhiroha en Rishikesh garantiza la seguridad, la higiene y la logística de viaje, especialmente para mujeres que viajan solas. Recogida en el aeropuerto, videovigilancia y más.",
    images: [{ url: "/img/adhiroha-og.jpg", width: 1200, height: 630, alt: "Adhiroha Yoga School" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Seguridad e higiene en nuestro ashram de Rishikesh | Adhiroha",
    description: "Cómo Adhiroha en Rishikesh garantiza la seguridad, la higiene y la logística de viaje, especialmente para mujeres que viajan solas. Recogida en el aeropuerto, videovigilancia y más.",
    images: ["/img/adhiroha-og.jpg"],
  },
};

const pageSchema = graph(
  faqSchema(extractFaqs(content)),
  breadcrumbSchema([{ name: "Seguridad e higiene", url: ES }])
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
