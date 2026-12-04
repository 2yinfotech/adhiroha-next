// Italian Codice di Condotta page — reuses the English page's CSS/JS unchanged; only the copy differs.
import "../../../(en)/(main)/yoga-ashram-in-india-code-of-conduct/styles.css";
import content from "./content";
import scripts from "../../../(en)/(main)/yoga-ashram-in-india-code-of-conduct/scripts";
import PageScripts from "@/components/PageScripts";
import JsonLd from "@/components/JsonLd";
import { graph, breadcrumbSchema, extractFaqs, faqSchema, SITE, hreflangFor } from "@/lib/seo";
import StaticHtml from "@/components/StaticHtml";

const IT = "/it/codice-di-condotta/";
const EN = "/yoga-ashram-in-india-code-of-conduct/";

export const metadata = {
  title: "Codice di Condotta e Politiche | Adhiroha, Rishikesh",
  description:
    "Consulta il codice di condotta, le regole della scuola e le politiche di rimborso e cancellazione della formazione insegnanti di yoga presso Adhiroha, Rishikesh, India.",
  alternates: {
    canonical: IT,
    languages: hreflangFor(EN),
  },
  openGraph: {
    type: "website", siteName: "Adhiroha Yoga School", locale: "it_IT", url: `${SITE}${IT}`,
    title: "Codice di Condotta e Politiche | Adhiroha, Rishikesh",
    description: "Consulta il codice di condotta, le regole della scuola e le politiche di rimborso e cancellazione della formazione insegnanti di yoga presso Adhiroha, Rishikesh, India.",
    images: [{ url: "/img/adhiroha-og.jpg", width: 1200, height: 630, alt: "Adhiroha Yoga School" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Codice di Condotta e Politiche | Adhiroha, Rishikesh",
    description: "Consulta il codice di condotta, le regole della scuola e le politiche di rimborso e cancellazione della formazione insegnanti di yoga presso Adhiroha, Rishikesh, India.",
    images: ["/img/adhiroha-og.jpg"],
  },
};

const pageSchema = graph(
  faqSchema(extractFaqs(content)),
  breadcrumbSchema([{ name: "Codice di Condotta", url: IT }])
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
