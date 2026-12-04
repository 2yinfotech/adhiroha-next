// Dutch "Over ons" page — reuses the English page's CSS/JS unchanged; only the copy differs.
import "../../../(en)/(main)/about-us/styles.css";
import content from "./content";
import scripts from "../../../(en)/(main)/about-us/scripts";
import PageScripts from "@/components/PageScripts";
import JsonLd from "@/components/JsonLd";
import { graph, breadcrumbSchema, extractFaqs, faqSchema, SITE, hreflangFor } from "@/lib/seo";
import StaticHtml from "@/components/StaticHtml";

const NL = "/nl/over-ons/";
const EN = "/about-us/";

export const metadata = {
  title: "Over Adhiroha | Yogaschool in Rishikesh, India",
  description:
    "Maak kennis met Adhiroha, een bij Yoga Alliance geregistreerde yogaschool in Upper Tapovan, Rishikesh, met 20.000 vierkante voet terrein en meer dan 3.000 opgeleide studenten uit ruim 70 landen.",
  alternates: {
    canonical: NL,
    languages: hreflangFor(EN),
  },
  openGraph: {
    type: "website", siteName: "Adhiroha Yoga School", locale: "nl_NL", url: `${SITE}${NL}`,
    title: "Over Adhiroha | Yogaschool in Rishikesh, India",
    description: "Maak kennis met Adhiroha, een bij Yoga Alliance geregistreerde yogaschool in Upper Tapovan, Rishikesh, met 20.000 vierkante voet terrein en meer dan 3.000 opgeleide studenten uit ruim 70 landen.",
    images: [{ url: "/img/adhiroha-og.jpg", width: 1200, height: 630, alt: "Adhiroha Yoga School" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Over Adhiroha | Yogaschool in Rishikesh, India",
    description: "Maak kennis met Adhiroha, een bij Yoga Alliance geregistreerde yogaschool in Upper Tapovan, Rishikesh, met 20.000 vierkante voet terrein en meer dan 3.000 opgeleide studenten uit ruim 70 landen.",
    images: ["/img/adhiroha-og.jpg"],
  },
};

const pageSchema = graph(
  faqSchema(extractFaqs(content)),
  breadcrumbSchema([{ name: "Over ons", url: NL }])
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
