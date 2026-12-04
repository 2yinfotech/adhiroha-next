// German Galerie page — reuses the English page's CSS/JS unchanged; only the copy differs.
import "../../../(en)/(main)/yoga-gallery-india/styles.css";
import content from "./content";
import scripts from "../../../(en)/(main)/yoga-gallery-india/scripts";
import PageScripts from "@/components/PageScripts";
import JsonLd from "@/components/JsonLd";
import { graph, breadcrumbSchema, courseSchema, extractFaqs, faqSchema, SITE, hreflangFor } from "@/lib/seo";
import StaticHtml from "@/components/StaticHtml";

const DE = "/de/yoga-galerie-indien/";
const EN = "/yoga-gallery-india/";

export const metadata = {
  title: "Yoga-Galerie | Der Adhiroha Ashram, Rishikesh",
  description: "177 ehrliche Fotos aus der Adhiroha-Schule in Upper Tapovan, Rishikesh, die Shala, die Zimmer, das Essen, die Zeremonien und die Menschen.",
  alternates: {
    canonical: DE,
    languages: hreflangFor(EN),
  },
  openGraph: {
    type: "website", siteName: "Adhiroha Yoga School", locale: "de_DE", url: `${SITE}${DE}`,
    title: "Yoga-Galerie | Der Adhiroha Ashram, Rishikesh", description: "177 ehrliche Fotos aus der Adhiroha-Schule in Upper Tapovan, Rishikesh, die Shala, die Zimmer, das Essen, die Zeremonien und die Menschen.",
    images: [{ url: "/img/adhiroha-og.jpg", width: 1200, height: 630, alt: "Adhiroha Yoga School" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Yoga-Galerie | Der Adhiroha Ashram, Rishikesh",
    description: "177 ehrliche Fotos aus der Adhiroha-Schule in Upper Tapovan, Rishikesh, die Shala, die Zimmer, das Essen, die Zeremonien und die Menschen.",
    images: ["/img/adhiroha-og.jpg"],
  },
};

const pageSchema = graph(
  faqSchema(extractFaqs(content)),
  breadcrumbSchema([{ name: "Galerie", url: DE }])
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
