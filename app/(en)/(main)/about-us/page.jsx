import "./styles.css";
import { withOpenGraph } from "@/lib/root-metadata";
import content from "./content";
import scripts from "./scripts";
import PageScripts from "@/components/PageScripts";
import JsonLd from "@/components/JsonLd";
import { graph, breadcrumbSchema, extractFaqs, faqSchema, hreflangFor } from "@/lib/seo";
import StaticHtml from "@/components/StaticHtml";

export const metadata = withOpenGraph({
  title: "About Adhiroha | Yoga School in Rishikesh, India",
  description:
    "Adhiroha is a Yoga Alliance registered yoga school in Upper Tapovan, Rishikesh, 20,000 sq ft campus, 3,000+ students trained from over 70 countries.",
  alternates: { canonical: "/about-us/", languages: hreflangFor("/about-us/") }
});

// Structured data for this page — Course/FAQ/breadcrumbs so the listing
// can earn rich results. FAQs are parsed from the page's own markup.
const pageSchema = graph(
    faqSchema(extractFaqs(content)),
    breadcrumbSchema([{ name: "About Us", url: "/about-us/" }])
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
