// Spanish Código de conducta page — reuses the English page's CSS/JS unchanged; only the copy differs.
import "../../../(en)/(main)/yoga-ashram-in-india-code-of-conduct/styles.css";
import content from "./content";
import scripts from "../../../(en)/(main)/yoga-ashram-in-india-code-of-conduct/scripts";
import PageScripts from "@/components/PageScripts";
import JsonLd from "@/components/JsonLd";
import { graph, breadcrumbSchema, extractFaqs, faqSchema, SITE, hreflangFor } from "@/lib/seo";
import StaticHtml from "@/components/StaticHtml";

const ES = "/es/codigo-de-conducta/";
const EN = "/yoga-ashram-in-india-code-of-conduct/";

export const metadata = {
  title: "Código de conducta y políticas | Adhiroha, Rishikesh",
  description:
    "Consulta el código de conducta, las normas de la escuela, y las políticas de reembolso y cancelación de la formación de profesor de yoga en Adhiroha, Rishikesh, India.",
  alternates: {
    canonical: ES,
    languages: hreflangFor(EN),
  },
  openGraph: {
    type: "website", siteName: "Adhiroha Yoga School", locale: "es_ES", url: `${SITE}${ES}`,
    title: "Código de conducta y políticas | Adhiroha, Rishikesh",
    description: "Consulta el código de conducta, las normas de la escuela, y las políticas de reembolso y cancelación de la formación de profesor de yoga en Adhiroha, Rishikesh, India.",
    images: [{ url: "/img/adhiroha-og.jpg", width: 1200, height: 630, alt: "Adhiroha Yoga School" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Código de conducta y políticas | Adhiroha, Rishikesh",
    description: "Consulta el código de conducta, las normas de la escuela, y las políticas de reembolso y cancelación de la formación de profesor de yoga en Adhiroha, Rishikesh, India.",
    images: ["/img/adhiroha-og.jpg"],
  },
};

const pageSchema = graph(
  faqSchema(extractFaqs(content)),
  breadcrumbSchema([{ name: "Código de conducta", url: ES }])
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
