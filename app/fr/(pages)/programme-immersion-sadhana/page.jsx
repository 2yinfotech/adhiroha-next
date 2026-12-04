// French Programme d'immersion Sadhana page — reuses the English page's CSS/JS unchanged; only the copy differs.
import "../../../(en)/(main)/sadhana-immersion-programme/styles.css";
import content from "./content";
import scripts from "../../../(en)/(main)/sadhana-immersion-programme/scripts";
import PageScripts from "@/components/PageScripts";
import JsonLd from "@/components/JsonLd";
import { graph, breadcrumbSchema, courseSchema, extractFaqs, faqSchema, SITE, courseFacts, hreflangFor } from "@/lib/seo";
import StaticHtml from "@/components/StaticHtml";

const FR = "/fr/programme-immersion-sadhana/";
const EN = "/sadhana-immersion-programme/";

export const metadata = {
  title: "Programme d’immersion Sadhana à Rishikesh | 15 jours",
  description:
    "Une immersion Sadhana de 15 jours à Rishikesh pour une pratique personnelle plus profonde, sadhana quotidienne disciplinée, silence et vie yogique dans notre école himalayenne.",
  alternates: {
    canonical: FR,
    languages: hreflangFor(EN),
  },
  openGraph: {
    type: "website", siteName: "Adhiroha Yoga School", locale: "fr_FR", url: `${SITE}${FR}`,
    title: "Programme d’immersion Sadhana à Rishikesh | 15 jours",
    description: "Une immersion Sadhana de 15 jours à Rishikesh pour une pratique personnelle plus profonde, sadhana quotidienne disciplinée, silence et vie yogique dans notre école himalayenne.",
    images: [{ url: "/img/adhiroha-og.jpg", width: 1200, height: 630, alt: "Adhiroha Yoga School" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Programme d’immersion Sadhana à Rishikesh | 15 jours",
    description: "Une immersion Sadhana de 15 jours à Rishikesh pour une pratique personnelle plus profonde, sadhana quotidienne disciplinée, silence et vie yogique dans notre école himalayenne.",
    images: ["/img/adhiroha-og.jpg"],
  },
};

const pageSchema = graph(
  courseSchema({
    name: "Programme d’immersion Sadhana à Rishikesh",
    description: metadata.description,
    url: FR,
    price: 699,
    days: 15,
    styles: "Sadhana quotidienne, méditation, silence, vie yogique",
  ...courseFacts("/sadhana-immersion-programme/")}),
  faqSchema(extractFaqs(content)),
  breadcrumbSchema([{ name: "Programme d’immersion Sadhana", url: FR }])
);

export default function Page() {
  return (
    <div lang="fr">
      <JsonLd data={pageSchema} />
      <StaticHtml html={content} />
      <PageScripts code={scripts} />
    </div>
  );
}
