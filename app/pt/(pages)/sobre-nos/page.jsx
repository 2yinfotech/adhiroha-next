// Portuguese "Sobre nós" page — reuses the English page's CSS/JS unchanged; only the copy differs.
import "../../../(en)/(main)/about-us/styles.css";
import content from "./content";
import scripts from "../../../(en)/(main)/about-us/scripts";
import PageScripts from "@/components/PageScripts";
import JsonLd from "@/components/JsonLd";
import { graph, breadcrumbSchema, extractFaqs, faqSchema, SITE, hreflangFor } from "@/lib/seo";
import StaticHtml from "@/components/StaticHtml";

const PT = "/pt/sobre-nos/";
const EN = "/about-us/";

export const metadata = {
  title: "Sobre a Adhiroha | Escola de Yoga em Rishikesh, Índia",
  description:
    "Conheça a Adhiroha, uma escola de yoga registrada na Yoga Alliance em Upper Tapovan, Rishikesh, com 20.000 pés quadrados de campus e mais de 3.000 alunos formados de mais de 70 países.",
  alternates: {
    canonical: PT,
    languages: hreflangFor(EN),
  },
  openGraph: {
    type: "website", siteName: "Adhiroha Yoga School", locale: "pt_BR", url: `${SITE}${PT}`,
    title: "Sobre a Adhiroha | Escola de Yoga em Rishikesh, Índia",
    description: "Conheça a Adhiroha, uma escola de yoga registrada na Yoga Alliance em Upper Tapovan, Rishikesh, com 20.000 pés quadrados de campus e mais de 3.000 alunos formados de mais de 70 países.",
    images: [{ url: "/img/adhiroha-og.jpg", width: 1200, height: 630, alt: "Adhiroha Yoga School" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sobre a Adhiroha | Escola de Yoga em Rishikesh, Índia",
    description: "Conheça a Adhiroha, uma escola de yoga registrada na Yoga Alliance em Upper Tapovan, Rishikesh, com 20.000 pés quadrados de campus e mais de 3.000 alunos formados de mais de 70 países.",
    images: ["/img/adhiroha-og.jpg"],
  },
};

const pageSchema = graph(
  faqSchema(extractFaqs(content)),
  breadcrumbSchema([{ name: "Sobre nós", url: PT }])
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
