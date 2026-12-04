// German Sicherheit & Hygiene page — reuses the English page's CSS/JS unchanged; only the copy differs.
import "../../../(en)/(main)/safety-hygiene-in-rishikesh/styles.css";
import content from "./content";
import scripts from "../../../(en)/(main)/safety-hygiene-in-rishikesh/scripts";
import PageScripts from "@/components/PageScripts";
import JsonLd from "@/components/JsonLd";
import { graph, breadcrumbSchema, courseSchema, extractFaqs, faqSchema, SITE, hreflangFor } from "@/lib/seo";
import StaticHtml from "@/components/StaticHtml";

const DE = "/de/sicherheit-hygiene-rishikesh/";
const EN = "/safety-hygiene-in-rishikesh/";

export const metadata = {
  title: "Sicherheit & Hygiene in unserem Rishikesh-Ashram | Adhiroha",
  description: "Wie Adhiroha in Rishikesh für Sicherheit, Hygiene und Reiselogistik sorgt, besonders für allein reisende Frauen. Abholung, Videoüberwachung und mehr.",
  alternates: {
    canonical: DE,
    languages: hreflangFor(EN),
  },
  openGraph: {
    type: "website", siteName: "Adhiroha Yoga School", locale: "de_DE", url: `${SITE}${DE}`,
    title: "Sicherheit & Hygiene in unserem Rishikesh-Ashram | Adhiroha", description: "Wie Adhiroha in Rishikesh für Sicherheit, Hygiene und Reiselogistik sorgt, besonders für allein reisende Frauen. Abholung, Videoüberwachung und mehr.",
    images: [{ url: "/img/adhiroha-og.jpg", width: 1200, height: 630, alt: "Adhiroha Yoga School" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sicherheit & Hygiene in unserem Rishikesh-Ashram | Adhiroha",
    description: "Wie Adhiroha in Rishikesh für Sicherheit, Hygiene und Reiselogistik sorgt, besonders für allein reisende Frauen. Abholung, Videoüberwachung und mehr.",
    images: ["/img/adhiroha-og.jpg"],
  },
};

const pageSchema = graph(
  faqSchema(extractFaqs(content)),
  breadcrumbSchema([{ name: "Sicherheit & Hygiene", url: DE }])
);

export default function Page() {
  return (
    <div lang="de">
      <JsonLd data={pageSchema} />
      <StaticHtml html={content} />
      <PageScripts code={scripts} />
    </div>
  );
}
