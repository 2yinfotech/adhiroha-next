// Polish "O nas" page — reuses the English page's CSS/JS unchanged; only the copy differs.
import "../../../(en)/(main)/about-us/styles.css";
import content from "./content";
import scripts from "../../../(en)/(main)/about-us/scripts";
import PageScripts from "@/components/PageScripts";
import JsonLd from "@/components/JsonLd";
import { graph, breadcrumbSchema, extractFaqs, faqSchema, SITE, hreflangFor } from "@/lib/seo";
import StaticHtml from "@/components/StaticHtml";

const PL = "/pl/o-nas/";
const EN = "/about-us/";

export const metadata = {
  title: "O Adhiroha | Szkoła Jogi w Riszikeś, Indie",
  description:
    "Poznaj Adhiroha, zarejestrowaną w Yoga Alliance szkołę jogi w Upper Tapovan w Riszikeś, z kampusem o powierzchni 20 000 stóp kw. i ponad 3000 uczniów z przeszło 70 krajów.",
  alternates: {
    canonical: PL,
    languages: hreflangFor(EN),
  },
  openGraph: {
    type: "website", siteName: "Adhiroha Yoga School", locale: "pl_PL", url: `${SITE}${PL}`,
    title: "O Adhiroha | Szkoła Jogi w Riszikeś, Indie",
    description: "Poznaj Adhiroha, zarejestrowaną w Yoga Alliance szkołę jogi w Upper Tapovan w Riszikeś, z kampusem o powierzchni 20 000 stóp kw. i ponad 3000 uczniów z przeszło 70 krajów.",
    images: [{ url: "/img/adhiroha-og.jpg", width: 1200, height: 630, alt: "Adhiroha Yoga School" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "O Adhiroha | Szkoła Jogi w Riszikeś, Indie",
    description: "Poznaj Adhiroha, zarejestrowaną w Yoga Alliance szkołę jogi w Upper Tapovan w Riszikeś, z kampusem o powierzchni 20 000 stóp kw. i ponad 3000 uczniów z przeszło 70 krajów.",
    images: ["/img/adhiroha-og.jpg"],
  },
};

const pageSchema = graph(
  faqSchema(extractFaqs(content)),
  breadcrumbSchema([{ name: "O nas", url: PL }])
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
