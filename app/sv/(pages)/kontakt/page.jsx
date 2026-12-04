// Swedish "Kontakt" page — reuses the English page's CSS/JS unchanged; only the copy differs.
import "../../../(en)/(main)/contact-us/styles.css";
import content from "./content";
import scripts from "../../../(en)/(main)/contact-us/scripts";
import PageScripts from "@/components/PageScripts";
import JsonLd from "@/components/JsonLd";
import { graph, breadcrumbSchema, extractFaqs, faqSchema, SITE, hreflangFor } from "@/lib/seo";
import StaticHtml from "@/components/StaticHtml";

const SV = "/sv/kontakt/";
const EN = "/contact-us/";

export const metadata = {
  title: "Kontakt | Adhiroha, Yogaskola i Rishikesh",
  description:
    "Kontakta yogaskolan Adhiroha i Upper Tapovan, Rishikesh. WhatsApp, e-post eller formulär, det är en riktig människa som svarar, oftast inom en dag.",
  alternates: {
    canonical: SV,
    languages: hreflangFor(EN),
  },
  openGraph: {
    type: "website", siteName: "Adhiroha Yoga School", locale: "sv_SE", url: `${SITE}${SV}`,
    title: "Kontakt | Adhiroha, Yogaskola i Rishikesh",
    description: "Kontakta yogaskolan Adhiroha i Upper Tapovan, Rishikesh. WhatsApp, e-post eller formulär, det är en riktig människa som svarar, oftast inom en dag.",
    images: [{ url: "/img/adhiroha-og.jpg", width: 1200, height: 630, alt: "Adhiroha Yoga School" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kontakt | Adhiroha, Yogaskola i Rishikesh",
    description: "Kontakta yogaskolan Adhiroha i Upper Tapovan, Rishikesh. WhatsApp, e-post eller formulär, det är en riktig människa som svarar, oftast inom en dag.",
    images: ["/img/adhiroha-og.jpg"],
  },
};

const pageSchema = graph(
  faqSchema(extractFaqs(content)),
  breadcrumbSchema([{ name: "Kontakt", url: SV }])
);

export default function Page() {
  return (
    <div lang="sv">
      <JsonLd data={pageSchema} />
      <StaticHtml html={content} />
      <PageScripts code={scripts} />
    </div>
  );
}
