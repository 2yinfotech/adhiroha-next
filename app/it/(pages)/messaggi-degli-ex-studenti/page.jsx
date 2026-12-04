// Italian Messaggi degli Ex Studenti page — reuses the English page's CSS/JS unchanged; only the copy differs.
import "../../../(en)/(main)/soon-after-message/styles.css";
import content from "./content";
import scripts from "../../../(en)/(main)/soon-after-message/scripts";
import PageScripts from "@/components/PageScripts";
import JsonLd from "@/components/JsonLd";
import { graph, breadcrumbSchema, extractFaqs, faqSchema, SITE, hreflangFor } from "@/lib/seo";
import StaticHtml from "@/components/StaticHtml";

const IT = "/it/messaggi-degli-ex-studenti/";
const EN = "/soon-after-message/";

export const metadata = {
  title: "Recensioni degli Studenti e Messaggi degli Ex Allievi | Adhiroha",
  description:
    "Leggi cosa dicono i diplomati subito dopo la loro formazione ad Adhiroha, messaggi sinceri dagli studenti dei nostri corsi di 200, 300 e 500 ore a Rishikesh.",
  alternates: {
    canonical: IT,
    languages: hreflangFor(EN),
  },
  openGraph: {
    type: "website", siteName: "Adhiroha Yoga School", locale: "it_IT", url: `${SITE}${IT}`,
    title: "Recensioni degli Studenti e Messaggi degli Ex Allievi | Adhiroha",
    description: "Leggi cosa dicono i diplomati subito dopo la loro formazione ad Adhiroha, messaggi sinceri dagli studenti dei nostri corsi di 200, 300 e 500 ore a Rishikesh.",
    images: [{ url: "/img/adhiroha-og.jpg", width: 1200, height: 630, alt: "Adhiroha Yoga School" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Recensioni degli Studenti e Messaggi degli Ex Allievi | Adhiroha",
    description: "Leggi cosa dicono i diplomati subito dopo la loro formazione ad Adhiroha, messaggi sinceri dagli studenti dei nostri corsi di 200, 300 e 500 ore a Rishikesh.",
    images: ["/img/adhiroha-og.jpg"],
  },
};

const pageSchema = graph(
  faqSchema(extractFaqs(content)),
  breadcrumbSchema([{ name: "Recensioni degli Studenti", url: IT }])
);

export default function Page() {
  return (
    <div lang="it">
      <JsonLd data={pageSchema} />
      <StaticHtml html={content} />
      <PageScripts code={scripts} />
    </div>
  );
}
