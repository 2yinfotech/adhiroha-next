// French FAQ page — reuses the English page's CSS/JS unchanged; only the copy differs.
import "../../../(en)/(main)/faqs-of-yoga-school-in-india/styles.css";
import content from "./content";
import scripts from "../../../(en)/(main)/faqs-of-yoga-school-in-india/scripts";
import PageScripts from "@/components/PageScripts";
import JsonLd from "@/components/JsonLd";
import { graph, breadcrumbSchema, extractFaqs, faqSchema, SITE, hreflangFor } from "@/lib/seo";
import StaticHtml from "@/components/StaticHtml";

const FR = "/fr/faq-ecole-de-yoga-inde/";
const EN = "/faqs-of-yoga-school-in-india/";

export const metadata = {
  title: "FAQ | École de formation de professeur de yoga à Rishikesh, Inde | Adhiroha",
  description:
    "Réponses aux questions les plus fréquentes sur la formation de professeur de yoga d’Adhiroha à Rishikesh, le cours, le voyage et les repas, l’inscription, la certification et la remise des diplômes.",
  alternates: {
    canonical: FR,
    languages: hreflangFor(EN),
  },
  openGraph: {
    type: "website", siteName: "Adhiroha Yoga School", locale: "fr_FR", url: `${SITE}${FR}`,
    title: "FAQ | École de formation de professeur de yoga à Rishikesh, Inde | Adhiroha",
    description: "Réponses aux questions les plus fréquentes sur la formation de professeur de yoga d’Adhiroha à Rishikesh, le cours, le voyage et les repas, l’inscription, la certification et la remise des diplômes.",
    images: [{ url: "/img/adhiroha-og.jpg", width: 1200, height: 630, alt: "Adhiroha Yoga School" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "FAQ | École de formation de professeur de yoga à Rishikesh, Inde | Adhiroha",
    description: "Réponses aux questions les plus fréquentes sur la formation de professeur de yoga d’Adhiroha à Rishikesh, le cours, le voyage et les repas, l’inscription, la certification et la remise des diplômes.",
    images: ["/img/adhiroha-og.jpg"],
  },
};

// FAQs are parsed from the page's own markup so the listing can earn rich results.
const pageSchema = graph(
  faqSchema(extractFaqs(content)),
  breadcrumbSchema([{ name: "FAQ", url: FR }])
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
