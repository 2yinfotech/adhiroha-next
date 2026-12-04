// Portuguese teachers page — reuses the English page's CSS/JS unchanged; only the copy differs.
import "../../../(en)/(main)/yoga-teachers-in-india/styles.css";
import content from "./content";
import scripts from "../../../(en)/(main)/yoga-teachers-in-india/scripts";
import PageScripts from "@/components/PageScripts";
import JsonLd from "@/components/JsonLd";
import { graph, breadcrumbSchema, extractFaqs, faqSchema, SITE, teacherSchemas, hreflangFor } from "@/lib/seo";
import StaticHtml from "@/components/StaticHtml";

const PT = "/pt/professores-de-yoga-na-india/";
const EN = "/yoga-teachers-in-india/";

export const metadata = {
  title: "Nossos Professores de Yoga na Índia | Acharyas da Adhiroha, Rishikesh",
  description:
    "Conheça os 11 acharyas de yoga da Adhiroha em Rishikesh, mestres em Ciência Yogue e doutores em naturopatia, com mais de 115 anos de experiência de ensino somada.",
  alternates: {
    canonical: PT,
    languages: hreflangFor(EN),
  },
  openGraph: {
    type: "website", siteName: "Adhiroha Yoga School", locale: "pt_BR", url: `${SITE}${PT}`,
    title: "Nossos Professores de Yoga na Índia | Acharyas da Adhiroha, Rishikesh",
    description: "Conheça os 11 acharyas de yoga da Adhiroha em Rishikesh, mestres em Ciência Yogue e doutores em naturopatia, com mais de 115 anos de experiência de ensino somada.",
    images: [{ url: "/img/adhiroha-og.jpg", width: 1200, height: 630, alt: "Adhiroha Yoga School" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nossos Professores de Yoga na Índia | Acharyas da Adhiroha, Rishikesh",
    description: "Conheça os 11 acharyas de yoga da Adhiroha em Rishikesh, mestres em Ciência Yogue e doutores em naturopatia, com mais de 115 anos de experiência de ensino somada.",
    images: ["/img/adhiroha-og.jpg"],
  },
};

const pageSchema = graph(
  ...teacherSchemas("pt"),
  faqSchema(extractFaqs(content)),
  breadcrumbSchema([{ name: "Nossos instrutores", url: PT }])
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
