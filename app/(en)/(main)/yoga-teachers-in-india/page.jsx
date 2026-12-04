import "./styles.css";
import { withOpenGraph } from "@/lib/root-metadata";
import content from "./content";
import scripts from "./scripts";
import PageScripts from "@/components/PageScripts";
import JsonLd from "@/components/JsonLd";
import { graph, breadcrumbSchema, extractFaqs, faqSchema, teacherSchemas, hreflangFor } from "@/lib/seo";
import StaticHtml from "@/components/StaticHtml";

export const metadata = withOpenGraph({
  title: "Our Yoga Teachers in Rishikesh, India | Adhiroha",
  description:
    "Meet the experienced Indian acharyas who teach at Adhiroha, lifelong practitioners of hatha, ashtanga, pranayama and yoga philosophy in Rishikesh.",
  alternates: { canonical: "/yoga-teachers-in-india/", languages: hreflangFor("/yoga-teachers-in-india/") }
});

// Structured data for this page — Course/FAQ/breadcrumbs so the listing
// can earn rich results. FAQs are parsed from the page's own markup.
const pageSchema = graph(
  ...teacherSchemas(),
    faqSchema(extractFaqs(content)),
    breadcrumbSchema([{ name: "Our Teachers", url: "/yoga-teachers-in-india/" }])
);


export default function Page() {
  return (
    <>
      <JsonLd data={pageSchema} />
      <StaticHtml html={content} />
      <PageScripts code={scripts} />
    </>
  );
}
