// Portuguese safety & hygiene page — reuses the English page's CSS/JS unchanged; only the copy differs.
import "../../../(en)/(main)/safety-hygiene-in-rishikesh/styles.css";
import content from "./content";
import scripts from "../../../(en)/(main)/safety-hygiene-in-rishikesh/scripts";
import PageScripts from "@/components/PageScripts";
import JsonLd from "@/components/JsonLd";
import { graph, breadcrumbSchema, extractFaqs, faqSchema, SITE, hreflangFor } from "@/lib/seo";
import StaticHtml from "@/components/StaticHtml";

const PT = "/pt/seguranca-e-higiene-rishikesh/";
const EN = "/safety-hygiene-in-rishikesh/";

export const metadata = {
  title: "Segurança e Higiene | Ashram de Yoga Adhiroha, Rishikesh",
  description:
    "Câmeras 24/7, campus cercado, traslado do aeroporto incluso e apoio a mulheres viajando sozinhas, como a Adhiroha cuida da segurança e da higiene em Rishikesh.",
  alternates: {
    canonical: PT,
    languages: hreflangFor(EN),
  },
  openGraph: {
    type: "website", siteName: "Adhiroha Yoga School", locale: "pt_BR", url: `${SITE}${PT}`,
    title: "Segurança e Higiene | Ashram de Yoga Adhiroha, Rishikesh",
    description: "Câmeras 24/7, campus cercado, traslado do aeroporto incluso e apoio a mulheres viajando sozinhas, como a Adhiroha cuida da segurança e da higiene em Rishikesh.",
    images: [{ url: "/img/adhiroha-og.jpg", width: 1200, height: 630, alt: "Adhiroha Yoga School" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Segurança e Higiene | Ashram de Yoga Adhiroha, Rishikesh",
    description: "Câmeras 24/7, campus cercado, traslado do aeroporto incluso e apoio a mulheres viajando sozinhas, como a Adhiroha cuida da segurança e da higiene em Rishikesh.",
    images: ["/img/adhiroha-og.jpg"],
  },
};

const pageSchema = graph(
  faqSchema(extractFaqs(content)),
  breadcrumbSchema([{ name: "Segurança e higiene", url: PT }])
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
