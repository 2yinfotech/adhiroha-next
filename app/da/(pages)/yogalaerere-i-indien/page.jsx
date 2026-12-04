// Danish teachers page — reuses the English page's CSS/JS unchanged; only the copy differs.
import "../../../(en)/(main)/yoga-teachers-in-india/styles.css";
import content from "./content";
import scripts from "../../../(en)/(main)/yoga-teachers-in-india/scripts";
import PageScripts from "@/components/PageScripts";
import JsonLd from "@/components/JsonLd";
import { graph, breadcrumbSchema, extractFaqs, faqSchema, SITE, teacherSchemas, hreflangFor } from "@/lib/seo";
import StaticHtml from "@/components/StaticHtml";

const DA = "/da/yogalaerere-i-indien/";
const EN = "/yoga-teachers-in-india/";

export const metadata = {
  title: "Vores yogaundervisere i Indien | Adhirohas acharyaer, Rishikesh",
  description:
    "Mød Adhirohas 11 yoga-acharyaer i Rishikesh, kandidater i yogisk videnskab og doktorer i naturmedicin, med over 115 års samlet undervisningserfaring.",
  alternates: {
    canonical: DA,
    languages: hreflangFor(EN),
  },
  openGraph: {
    type: "website", siteName: "Adhiroha Yoga School", locale: "da_DK", url: `${SITE}${DA}`,
    title: "Vores yogaundervisere i Indien | Adhirohas acharyaer, Rishikesh",
    description: "Mød Adhirohas 11 yoga-acharyaer i Rishikesh, kandidater i yogisk videnskab og doktorer i naturmedicin, med over 115 års samlet undervisningserfaring.",
    images: [{ url: "/img/adhiroha-og.jpg", width: 1200, height: 630, alt: "Adhiroha Yoga School" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vores yogaundervisere i Indien | Adhirohas acharyaer, Rishikesh",
    description: "Mød Adhirohas 11 yoga-acharyaer i Rishikesh, kandidater i yogisk videnskab og doktorer i naturmedicin, med over 115 års samlet undervisningserfaring.",
    images: ["/img/adhiroha-og.jpg"],
  },
};

const pageSchema = graph(
  ...teacherSchemas("da"),
  faqSchema(extractFaqs(content)),
  breadcrumbSchema([{ name: "Vores undervisere", url: DA }])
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
