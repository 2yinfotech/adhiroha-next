// Danish code-of-conduct page — reuses the English page's CSS/JS unchanged; only the copy differs.
import "../../../(en)/(main)/yoga-ashram-in-india-code-of-conduct/styles.css";
import content from "./content";
import scripts from "../../../(en)/(main)/yoga-ashram-in-india-code-of-conduct/scripts";
import PageScripts from "@/components/PageScripts";
import JsonLd from "@/components/JsonLd";
import { graph, breadcrumbSchema, extractFaqs, faqSchema, SITE, hreflangFor } from "@/lib/seo";
import StaticHtml from "@/components/StaticHtml";

const DA = "/da/adfaerdskodeks/";
const EN = "/yoga-ashram-in-india-code-of-conduct/";

export const metadata = {
  title: "Adfærdskodeks og regler | Yogaskolen Adhiroha, Rishikesh",
  description:
    "Reglerne på Adhirohas skole i Rishikesh, de fire søjler, adfærdskodekset, nultolerancepolitikken og alt om priser, betaling og omlægning.",
  alternates: {
    canonical: DA,
    languages: hreflangFor(EN),
  },
  openGraph: {
    type: "website", siteName: "Adhiroha Yoga School", locale: "da_DK", url: `${SITE}${DA}`,
    title: "Adfærdskodeks og regler | Yogaskolen Adhiroha, Rishikesh",
    description: "Reglerne på Adhirohas skole i Rishikesh, de fire søjler, adfærdskodekset, nultolerancepolitikken og alt om priser, betaling og omlægning.",
    images: [{ url: "/img/adhiroha-og.jpg", width: 1200, height: 630, alt: "Adhiroha Yoga School" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Adfærdskodeks og regler | Yogaskolen Adhiroha, Rishikesh",
    description: "Reglerne på Adhirohas skole i Rishikesh, de fire søjler, adfærdskodekset, nultolerancepolitikken og alt om priser, betaling og omlægning.",
    images: ["/img/adhiroha-og.jpg"],
  },
};

const pageSchema = graph(
  faqSchema(extractFaqs(content)),
  breadcrumbSchema([{ name: "Adfærdskodeks", url: DA }])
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
