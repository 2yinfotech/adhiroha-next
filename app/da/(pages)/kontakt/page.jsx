// Danish "Kontakt" page — reuses the English page's CSS/JS unchanged; only the copy differs.
import "../../../(en)/(main)/contact-us/styles.css";
import content from "./content";
import scripts from "../../../(en)/(main)/contact-us/scripts";
import PageScripts from "@/components/PageScripts";
import JsonLd from "@/components/JsonLd";
import { graph, breadcrumbSchema, extractFaqs, faqSchema, SITE, hreflangFor } from "@/lib/seo";
import StaticHtml from "@/components/StaticHtml";

const DA = "/da/kontakt/";
const EN = "/contact-us/";

export const metadata = {
  title: "Kontakt | Adhiroha, Yogaskole i Rishikesh",
  description:
    "Kontakt yogaskolen Adhiroha i Upper Tapovan, Rishikesh. WhatsApp, e-mail eller formular, det er et rigtigt menneske, der svarer, som regel inden for et døgn.",
  alternates: {
    canonical: DA,
    languages: hreflangFor(EN),
  },
  openGraph: {
    type: "website", siteName: "Adhiroha Yoga School", locale: "da_DK", url: `${SITE}${DA}`,
    title: "Kontakt | Adhiroha, Yogaskole i Rishikesh",
    description: "Kontakt yogaskolen Adhiroha i Upper Tapovan, Rishikesh. WhatsApp, e-mail eller formular, det er et rigtigt menneske, der svarer, som regel inden for et døgn.",
    images: [{ url: "/img/adhiroha-og.jpg", width: 1200, height: 630, alt: "Adhiroha Yoga School" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kontakt | Adhiroha, Yogaskole i Rishikesh",
    description: "Kontakt yogaskolen Adhiroha i Upper Tapovan, Rishikesh. WhatsApp, e-mail eller formular, det er et rigtigt menneske, der svarer, som regel inden for et døgn.",
    images: ["/img/adhiroha-og.jpg"],
  },
};

const pageSchema = graph(
  faqSchema(extractFaqs(content)),
  breadcrumbSchema([{ name: "Kontakt", url: DA }])
);

export default function Page() {
  return (
    <div lang="da">
      <JsonLd data={pageSchema} />
      <StaticHtml html={content} />
      <PageScripts code={scripts} />
    </div>
  );
}
