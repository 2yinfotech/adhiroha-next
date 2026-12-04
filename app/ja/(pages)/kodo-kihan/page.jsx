// Japanese code-of-conduct page — reuses the English page's CSS/JS unchanged; only the copy differs.
import "../../../(en)/(main)/yoga-ashram-in-india-code-of-conduct/styles.css";
import content from "./content";
import scripts from "../../../(en)/(main)/yoga-ashram-in-india-code-of-conduct/scripts";
import PageScripts from "@/components/PageScripts";
import JsonLd from "@/components/JsonLd";
import { graph, breadcrumbSchema, extractFaqs, faqSchema, SITE, hreflangFor } from "@/lib/seo";
import StaticHtml from "@/components/StaticHtml";

const JA = "/ja/kodo-kihan/";
const EN = "/yoga-ashram-in-india-code-of-conduct/";

export const metadata = {
  title: "行動規範とポリシー | アディローハ・ヨガスクール、リシケシ",
  description:
    "リシケシのアディローハ・ヨガスクールのルール、4つの柱、行動規範、ゼロトレランス・ポリシー、そして料金・お支払い・日程変更に関するすべて。",
  alternates: {
    canonical: JA,
    languages: hreflangFor(EN),
  },
  openGraph: {
    type: "website", siteName: "Adhiroha Yoga School", locale: "ja_JP", url: `${SITE}${JA}`,
    title: "行動規範とポリシー | アディローハ・ヨガスクール、リシケシ",
    description: "リシケシのアディローハ・ヨガスクールのルール、4つの柱、行動規範、ゼロトレランス・ポリシー、そして料金・お支払い・日程変更に関するすべて。",
    images: [{ url: "/img/adhiroha-og.jpg", width: 1200, height: 630, alt: "Adhiroha Yoga School" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "行動規範とポリシー | アディローハ・ヨガスクール、リシケシ",
    description: "リシケシのアディローハ・ヨガスクールのルール、4つの柱、行動規範、ゼロトレランス・ポリシー、そして料金・お支払い・日程変更に関するすべて。",
    images: ["/img/adhiroha-og.jpg"],
  },
};

const pageSchema = graph(
  faqSchema(extractFaqs(content)),
  breadcrumbSchema([{ name: "行動規範", url: JA }])
);

export default function Page() {
  return (
    <div lang="ja">
      <JsonLd data={pageSchema} />
      <StaticHtml html={content} />
      <PageScripts code={scripts} />
    </div>
  );
}
