// Japanese "About us" page — reuses the English page's CSS/JS unchanged; only the copy differs.
import "../../../(en)/(main)/about-us/styles.css";
import content from "./content";
import scripts from "../../../(en)/(main)/about-us/scripts";
import PageScripts from "@/components/PageScripts";
import JsonLd from "@/components/JsonLd";
import { graph, breadcrumbSchema, extractFaqs, faqSchema, SITE, hreflangFor } from "@/lib/seo";
import StaticHtml from "@/components/StaticHtml";

const JA = "/ja/adhiroha-ni-tsuite/";
const EN = "/about-us/";

export const metadata = {
  title: "アディローハについて | インド・リシケシのヨガスクール",
  description:
    "アディローハをご紹介します。リシケシ、アッパー・タポヴァンにあるヨガアライアンス登録のヨガスクール。2万平方フィートの敷地と、70か国以上から3,000人を超える卒業生。",
  alternates: {
    canonical: JA,
    languages: hreflangFor(EN),
  },
  openGraph: {
    type: "website", siteName: "Adhiroha Yoga School", locale: "ja_JP", url: `${SITE}${JA}`,
    title: "アディローハについて | インド・リシケシのヨガスクール",
    description: "アディローハをご紹介します。リシケシ、アッパー・タポヴァンにあるヨガアライアンス登録のヨガスクール。2万平方フィートの敷地と、70か国以上から3,000人を超える卒業生。",
    images: [{ url: "/img/adhiroha-og.jpg", width: 1200, height: 630, alt: "Adhiroha Yoga School" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "アディローハについて | インド・リシケシのヨガスクール",
    description: "アディローハをご紹介します。リシケシ、アッパー・タポヴァンにあるヨガアライアンス登録のヨガスクール。2万平方フィートの敷地と、70か国以上から3,000人を超える卒業生。",
    images: ["/img/adhiroha-og.jpg"],
  },
};

const pageSchema = graph(
  faqSchema(extractFaqs(content)),
  breadcrumbSchema([{ name: "私たちについて", url: JA }])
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
