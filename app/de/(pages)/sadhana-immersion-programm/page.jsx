// German Sadhana Immersion Programm page — reuses the English page's CSS/JS unchanged; only the copy differs.
import "../../../(en)/(main)/sadhana-immersion-programme/styles.css";
import content from "./content";
import scripts from "../../../(en)/(main)/sadhana-immersion-programme/scripts";
import PageScripts from "@/components/PageScripts";
import JsonLd from "@/components/JsonLd";
import { graph, breadcrumbSchema, courseSchema, extractFaqs, faqSchema, SITE, courseFacts, hreflangFor } from "@/lib/seo";
import StaticHtml from "@/components/StaticHtml";

const DE = "/de/sadhana-immersion-programm/";
const EN = "/sadhana-immersion-programme/";

export const metadata = {
  title: "Sadhana Immersion Programm in Rishikesh | 15 Tage",
  description: "15-tägiges Sadhana Immersion Programm in Rishikesh, Eigenpraxis, Meditation, Stille und bewusstes yogisches Leben an der Schule.",
  alternates: {
    canonical: DE,
    languages: hreflangFor(EN),
  },
  openGraph: {
    type: "website", siteName: "Adhiroha Yoga School", locale: "de_DE", url: `${SITE}${DE}`,
    title: "Sadhana Immersion Programm in Rishikesh | 15 Tage", description: "15-tägiges Sadhana Immersion Programm in Rishikesh, Eigenpraxis, Meditation, Stille und bewusstes yogisches Leben an der Schule.",
    images: [{ url: "/img/adhiroha-og.jpg", width: 1200, height: 630, alt: "Adhiroha Yoga School" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sadhana Immersion Programm in Rishikesh | 15 Tage",
    description: "15-tägiges Sadhana Immersion Programm in Rishikesh, Eigenpraxis, Meditation, Stille und bewusstes yogisches Leben an der Schule.",
    images: ["/img/adhiroha-og.jpg"],
  },
};

const pageSchema = graph(
  courseSchema({ name: "Sadhana Immersion Programm in Rishikesh", description: metadata.description, url: DE, price: 699, days: 15, styles: "Tägliche Sadhana, Meditation, Stille, yogisches Leben" , ...courseFacts("/sadhana-immersion-programme/")}),
  faqSchema(extractFaqs(content)),
  breadcrumbSchema([{ name: "Sadhana Immersion Programm", url: DE }])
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
