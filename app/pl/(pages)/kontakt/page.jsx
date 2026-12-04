// Polish "Kontakt" page — reuses the English page's CSS/JS unchanged; only the copy differs.
import "../../../(en)/(main)/contact-us/styles.css";
import content from "./content";
import scripts from "../../../(en)/(main)/contact-us/scripts";
import PageScripts from "@/components/PageScripts";
import JsonLd from "@/components/JsonLd";
import { graph, breadcrumbSchema, extractFaqs, faqSchema, SITE, hreflangFor } from "@/lib/seo";
import StaticHtml from "@/components/StaticHtml";

const PL = "/pl/kontakt/";
const EN = "/contact-us/";

export const metadata = {
  title: "Kontakt | Adhiroha, Szkoła Jogi w Riszikeś",
  description:
    "Napisz do szkoły jogi Adhiroha w Upper Tapovan w Riszikeś. WhatsApp, e-mail lub formularz, odpowiada prawdziwy człowiek, zwykle w ciągu doby.",
  alternates: {
    canonical: PL,
    languages: hreflangFor(EN),
  },
  openGraph: {
    type: "website", siteName: "Adhiroha Yoga School", locale: "pl_PL", url: `${SITE}${PL}`,
    title: "Kontakt | Adhiroha, Szkoła Jogi w Riszikeś",
    description: "Napisz do szkoły jogi Adhiroha w Upper Tapovan w Riszikeś. WhatsApp, e-mail lub formularz, odpowiada prawdziwy człowiek, zwykle w ciągu doby.",
    images: [{ url: "/img/adhiroha-og.jpg", width: 1200, height: 630, alt: "Adhiroha Yoga School" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kontakt | Adhiroha, Szkoła Jogi w Riszikeś",
    description: "Napisz do szkoły jogi Adhiroha w Upper Tapovan w Riszikeś. WhatsApp, e-mail lub formularz, odpowiada prawdziwy człowiek, zwykle w ciągu doby.",
    images: ["/img/adhiroha-og.jpg"],
  },
};

const pageSchema = graph(
  faqSchema(extractFaqs(content)),
  breadcrumbSchema([{ name: "Kontakt", url: PL }])
);

export default function Page() {
  return (
    <div lang="pl">
      <JsonLd data={pageSchema} />
      <StaticHtml html={content} />
      <PageScripts code={scripts} />
    </div>
  );
}
