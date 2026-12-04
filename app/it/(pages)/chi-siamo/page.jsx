// Italian Chi Siamo page — reuses the English page's CSS/JS unchanged; only the copy differs.
import "../../../(en)/(main)/about-us/styles.css";
import content from "./content";
import scripts from "../../../(en)/(main)/about-us/scripts";
import PageScripts from "@/components/PageScripts";
import JsonLd from "@/components/JsonLd";
import { graph, breadcrumbSchema, extractFaqs, faqSchema, SITE, hreflangFor } from "@/lib/seo";
import StaticHtml from "@/components/StaticHtml";

const IT = "/it/chi-siamo/";
const EN = "/about-us/";

export const metadata = {
  title: "Chi è Adhiroha | Scuola di Yoga a Rishikesh, India",
  description:
    "Scopri Adhiroha, una scuola di yoga registrata presso Yoga Alliance a Upper Tapovan, Rishikesh, con 20.000 mq di campus e oltre 3.000 studenti formati da più di 70 paesi.",
  alternates: {
    canonical: IT,
    languages: hreflangFor(EN),
  },
  openGraph: {
    type: "website", siteName: "Adhiroha Yoga School", locale: "it_IT", url: `${SITE}${IT}`,
    title: "Chi è Adhiroha | Scuola di Yoga a Rishikesh, India",
    description: "Scopri Adhiroha, una scuola di yoga registrata presso Yoga Alliance a Upper Tapovan, Rishikesh, con 20.000 mq di campus e oltre 3.000 studenti formati da più di 70 paesi.",
    images: [{ url: "/img/adhiroha-og.jpg", width: 1200, height: 630, alt: "Adhiroha Yoga School" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Chi è Adhiroha | Scuola di Yoga a Rishikesh, India",
    description: "Scopri Adhiroha, una scuola di yoga registrata presso Yoga Alliance a Upper Tapovan, Rishikesh, con 20.000 mq di campus e oltre 3.000 studenti formati da più di 70 paesi.",
    images: ["/img/adhiroha-og.jpg"],
  },
};

const pageSchema = graph(
  faqSchema(extractFaqs(content)),
  breadcrumbSchema([{ name: "Chi Siamo", url: IT }])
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
