// Portuguese gallery page — reuses the English page's CSS/JS unchanged; only the copy differs.
import "../../../(en)/(main)/yoga-gallery-india/styles.css";
import content from "./content";
import scripts from "../../../(en)/(main)/yoga-gallery-india/scripts";
import PageScripts from "@/components/PageScripts";
import JsonLd from "@/components/JsonLd";
import { graph, breadcrumbSchema, extractFaqs, faqSchema, SITE, hreflangFor } from "@/lib/seo";
import StaticHtml from "@/components/StaticHtml";

const PT = "/pt/galeria-de-yoga-india/";
const EN = "/yoga-gallery-india/";

export const metadata = {
  title: "Galeria de Fotos | Ashram de Yoga Adhiroha em Rishikesh, Índia",
  description:
    "177 fotos honestas da escola Adhiroha em Upper Tapovan, Rishikesh, a shala, os quartos, a comida sáttvica, as cerimônias, os passeios e o dia da certificação.",
  alternates: {
    canonical: PT,
    languages: hreflangFor(EN),
  },
  openGraph: {
    type: "website", siteName: "Adhiroha Yoga School", locale: "pt_BR", url: `${SITE}${PT}`,
    title: "Galeria de Fotos | Ashram de Yoga Adhiroha em Rishikesh, Índia",
    description: "177 fotos honestas da escola Adhiroha em Upper Tapovan, Rishikesh, a shala, os quartos, a comida sáttvica, as cerimônias, os passeios e o dia da certificação.",
    images: [{ url: "/img/adhiroha-og.jpg", width: 1200, height: 630, alt: "Adhiroha Yoga School" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Galeria de Fotos | Ashram de Yoga Adhiroha em Rishikesh, Índia",
    description: "177 fotos honestas da escola Adhiroha em Upper Tapovan, Rishikesh, a shala, os quartos, a comida sáttvica, as cerimônias, os passeios e o dia da certificação.",
    images: ["/img/adhiroha-og.jpg"],
  },
};

const pageSchema = graph(
  faqSchema(extractFaqs(content)),
  breadcrumbSchema([{ name: "Galeria", url: PT }])
);

export default function Page() {
  return (
    <div lang="pt">
      <JsonLd data={pageSchema} />
      <StaticHtml html={content} />
      <PageScripts code={scripts} />
    </div>
  );
}
