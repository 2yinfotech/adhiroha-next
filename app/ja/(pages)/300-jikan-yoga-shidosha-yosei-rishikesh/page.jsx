// Japanese 300-hour course page — served at /ja/300-jikan-yoga-shidosha-yosei-rishikesh.
// Reuses the English course page's stylesheet and script unchanged; only the copy differs.
import "../../../(en)/(main)/300-hour-yoga-teacher-training-course-rishikesh/styles.css";
import rawContent from "./content";
import { withBatchTable, upcomingBatches } from "@/lib/batches";
import scripts from "../../../(en)/(main)/300-hour-yoga-teacher-training-course-rishikesh/scripts";
import PageScripts from "@/components/PageScripts";
import SectionNav from "@/components/SectionNav";
import JsonLd from "@/components/JsonLd";
import { graph, breadcrumbSchema, courseSchema, extractFaqs, faqSchema, SITE, courseFacts, studentVideoSchemas, hreflangFor } from "@/lib/seo";
import StaticHtml from "@/components/StaticHtml";

// The batch table is rendered here, not by scripts.js after load, so the
// dates are in the HTML. Revalidated daily so the months roll forward.
export const revalidate = 86400;
const content = rawContent;
const renderedContent = () => withBatchTable(rawContent, "300", "ja");

const JA = "/ja/300-jikan-yoga-shidosha-yosei-rishikesh/";
const EN = "/300-hour-yoga-teacher-training-course-rishikesh/";

const sections = [
  { label: "はじめに", target: "top" },
  { label: "料金", target: "course-glance" },
  { label: "科目", target: "curriculum" },
  { label: "一日の流れ", target: "daily-rhythm" },
  { label: "設備", target: "amenities" },
  { label: "宿泊", target: "accommodation" },
  { label: "講師", target: "your-teachers" },
  { label: "周辺", target: "finding-us" },
  { label: "お問い合わせ", target: "begin" }
];

export const metadata = {
  title: "リシケシの300時間ヨガ指導者養成コース | Adhiroha",
  description:
    "ヨガアライアンス登録校の上級300時間ヨガ指導者養成コース（リシケシ）。30日間、少人数制、ヒマラヤの学校での滞在、食事と遠足込み。",
  alternates: {
    canonical: JA,
    languages: hreflangFor(EN),
  },
  openGraph: {
    type: "website",
    siteName: "Adhiroha Yoga School",
    locale: "ja_JP",
    url: `${SITE}${JA}`,
    title: "リシケシの300時間ヨガ指導者養成コース | Adhiroha",
    description:
      "ヨガアライアンス登録校の上級300時間ヨガ指導者養成コース（リシケシ）。30日間、少人数制、ヒマラヤの学校での滞在、食事と遠足込み。",
    images: [{ url: "/img/adhiroha-og.jpg", width: 1200, height: 630, alt: "Adhiroha Yoga School" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "リシケシの300時間ヨガ指導者養成コース | Adhiroha",
    description: "ヨガアライアンス登録校の上級300時間ヨガ指導者養成コース（リシケシ）。30日間、少人数制、ヒマラヤの学校での滞在、食事と遠足込み。",
    images: ["/img/adhiroha-og.jpg"],
  },
};

const pageSchema = () => graph(
  ...studentVideoSchemas(),
  courseSchema({
    batches: upcomingBatches("300", 6),
    name: "リシケシの300時間ヨガ指導者養成コース",
    description: metadata.description,
    url: JA,
    price: 1500,
    days: 30,
    styles: "上級ハタヨガ、アシュタンガ・ヴィンヤサ、アライメント、プラーナヤーマ、瞑想、ヨガ哲学、解剖学、指導法",
  ...courseFacts("/300-hour-yoga-teacher-training-course-rishikesh/")}),
  faqSchema(extractFaqs(content)),
  breadcrumbSchema([{ name: "300時間ヨガ指導者養成コース", url: JA }])
);

export default function Page() {
  return (
    <div lang="ja">
      <JsonLd data={pageSchema()} />
      <StaticHtml html={renderedContent()} />
      <SectionNav sections={sections} />
      <PageScripts code={scripts} />
    </div>
  );
}
