// Italian Contatti page — reuses the English page's CSS/JS unchanged; only the copy differs.
import "../../../(en)/(main)/contact-us/styles.css";
import content from "./content";
import scripts from "../../../(en)/(main)/contact-us/scripts";
import PageScripts from "@/components/PageScripts";
import JsonLd from "@/components/JsonLd";
import { graph, breadcrumbSchema, extractFaqs, faqSchema, SITE, hreflangFor } from "@/lib/seo";
import StaticHtml from "@/components/StaticHtml";

const IT = "/it/contatti/";
const EN = "/contact-us/";

export const metadata = {
  title: "Contatta Adhiroha Yoga School | Rishikesh, India",
  description: "Contatta Adhiroha Yoga School a Upper Tapovan, Rishikesh. Chiamaci, scrivici su WhatsApp o via email per date dei corsi, tariffe e viaggio verso la scuola.",
  alternates: {
    canonical: IT,
    languages: hreflangFor(EN),
  },
  openGraph: {
    type: "website", siteName: "Adhiroha Yoga School", locale: "it_IT", url: `${SITE}${IT}`,
    title: "Contatta Adhiroha Yoga School | Rishikesh, India", description: "Contatta Adhiroha Yoga School a Upper Tapovan, Rishikesh. Chiamaci, scrivici su WhatsApp o via email per date dei corsi, tariffe e viaggio verso la scuola.",
    images: [{ url: "/img/adhiroha-og.jpg", width: 1200, height: 630, alt: "Adhiroha Yoga School" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contatta Adhiroha Yoga School | Rishikesh, India",
    description: "Contatta Adhiroha Yoga School a Upper Tapovan, Rishikesh. Chiamaci, scrivici su WhatsApp o via email per date dei corsi, tariffe e viaggio verso la scuola.",
    images: ["/img/adhiroha-og.jpg"],
  },
};

const pageSchema = graph(
  faqSchema(extractFaqs(content)),
  breadcrumbSchema([{ name: "Contatti", url: IT }])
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
