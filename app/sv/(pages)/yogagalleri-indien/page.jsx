// Swedish gallery page — reuses the English page's CSS/JS unchanged; only the copy differs.
import "../../../(en)/(main)/yoga-gallery-india/styles.css";
import content from "./content";
import scripts from "../../../(en)/(main)/yoga-gallery-india/scripts";
import PageScripts from "@/components/PageScripts";
import JsonLd from "@/components/JsonLd";
import { graph, breadcrumbSchema, extractFaqs, faqSchema, SITE, hreflangFor } from "@/lib/seo";
import StaticHtml from "@/components/StaticHtml";

const SV = "/sv/yogagalleri-indien/";
const EN = "/yoga-gallery-india/";

export const metadata = {
  title: "Fotogalleri | Yoga-ashramet Adhiroha i Rishikesh, Indien",
  description:
    "177 ärliga bilder från Adhirohas skola i Upper Tapovan, Rishikesh, shalan, rummen, den sattviska maten, ceremonierna, utflykterna och examensdagen.",
  alternates: {
    canonical: SV,
    languages: hreflangFor(EN),
  },
  openGraph: {
    type: "website", siteName: "Adhiroha Yoga School", locale: "sv_SE", url: `${SITE}${SV}`,
    title: "Fotogalleri | Yoga-ashramet Adhiroha i Rishikesh, Indien",
    description: "177 ärliga bilder från Adhirohas skola i Upper Tapovan, Rishikesh, shalan, rummen, den sattviska maten, ceremonierna, utflykterna och examensdagen.",
    images: [{ url: "/img/adhiroha-og.jpg", width: 1200, height: 630, alt: "Adhiroha Yoga School" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fotogalleri | Yoga-ashramet Adhiroha i Rishikesh, Indien",
    description: "177 ärliga bilder från Adhirohas skola i Upper Tapovan, Rishikesh, shalan, rummen, den sattviska maten, ceremonierna, utflykterna och examensdagen.",
    images: ["/img/adhiroha-og.jpg"],
  },
};

const pageSchema = graph(
  faqSchema(extractFaqs(content)),
  breadcrumbSchema([{ name: "Galleri", url: SV }])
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
