// German Kontakt page — reuses the English page's CSS/JS unchanged; only the copy differs.
import "../../../(en)/(main)/contact-us/styles.css";
import content from "./content";
import scripts from "../../../(en)/(main)/contact-us/scripts";
import PageScripts from "@/components/PageScripts";
import JsonLd from "@/components/JsonLd";
import { graph, breadcrumbSchema, courseSchema, extractFaqs, faqSchema, SITE, hreflangFor } from "@/lib/seo";
import StaticHtml from "@/components/StaticHtml";

const DE = "/de/kontakt/";
const EN = "/contact-us/";

export const metadata = {
  title: "Adhiroha Yoga School kontaktieren | Rishikesh, Indien",
  description: "Nimm Kontakt mit Adhiroha in Rishikesh auf, WhatsApp, Telefon oder E-Mail. Jede Nachricht wird von einem echten Menschen beantwortet, meist innerhalb eines Tages.",
  alternates: {
    canonical: DE,
    languages: hreflangFor(EN),
  },
  openGraph: {
    type: "website", siteName: "Adhiroha Yoga School", locale: "de_DE", url: `${SITE}${DE}`,
    title: "Adhiroha Yoga School kontaktieren | Rishikesh, Indien", description: "Nimm Kontakt mit Adhiroha in Rishikesh auf, WhatsApp, Telefon oder E-Mail. Jede Nachricht wird von einem echten Menschen beantwortet, meist innerhalb eines Tages.",
    images: [{ url: "/img/adhiroha-og.jpg", width: 1200, height: 630, alt: "Adhiroha Yoga School" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Adhiroha Yoga School kontaktieren | Rishikesh, Indien",
    description: "Nimm Kontakt mit Adhiroha in Rishikesh auf, WhatsApp, Telefon oder E-Mail. Jede Nachricht wird von einem echten Menschen beantwortet, meist innerhalb eines Tages.",
    images: ["/img/adhiroha-og.jpg"],
  },
};

const pageSchema = graph(
  faqSchema(extractFaqs(content)),
  breadcrumbSchema([{ name: "Kontakt", url: DE }])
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
