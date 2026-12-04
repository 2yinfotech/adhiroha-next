// Dutch "Contact" page — reuses the English page's CSS/JS unchanged; only the copy differs.
import "../../../(en)/(main)/contact-us/styles.css";
import content from "./content";
import scripts from "../../../(en)/(main)/contact-us/scripts";
import PageScripts from "@/components/PageScripts";
import JsonLd from "@/components/JsonLd";
import { graph, breadcrumbSchema, extractFaqs, faqSchema, SITE, hreflangFor } from "@/lib/seo";
import StaticHtml from "@/components/StaticHtml";

const NL = "/nl/contact/";
const EN = "/contact-us/";

export const metadata = {
  title: "Contact | Adhiroha, Yogaschool in Rishikesh",
  description:
    "Neem contact op met de yogaschool Adhiroha in Upper Tapovan, Rishikesh. WhatsApp, e-mail of formulier, er antwoordt een echt mens, meestal binnen een dag.",
  alternates: {
    canonical: NL,
    languages: hreflangFor(EN),
  },
  openGraph: {
    type: "website", siteName: "Adhiroha Yoga School", locale: "nl_NL", url: `${SITE}${NL}`,
    title: "Contact | Adhiroha, Yogaschool in Rishikesh",
    description: "Neem contact op met de yogaschool Adhiroha in Upper Tapovan, Rishikesh. WhatsApp, e-mail of formulier, er antwoordt een echt mens, meestal binnen een dag.",
    images: [{ url: "/img/adhiroha-og.jpg", width: 1200, height: 630, alt: "Adhiroha Yoga School" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact | Adhiroha, Yogaschool in Rishikesh",
    description: "Neem contact op met de yogaschool Adhiroha in Upper Tapovan, Rishikesh. WhatsApp, e-mail of formulier, er antwoordt een echt mens, meestal binnen een dag.",
    images: ["/img/adhiroha-og.jpg"],
  },
};

const pageSchema = graph(
  faqSchema(extractFaqs(content)),
  breadcrumbSchema([{ name: "Contact", url: NL }])
);

export default function Page() {
  return (
    <div lang="nl">
      <JsonLd data={pageSchema} />
      <StaticHtml html={content} />
      <PageScripts code={scripts} />
    </div>
  );
}
