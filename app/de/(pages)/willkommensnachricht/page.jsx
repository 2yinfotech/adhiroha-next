// German Schülerstimmen page — reuses the English page's CSS/JS unchanged; only the copy differs.
import "../../../(en)/(main)/soon-after-message/styles.css";
import content from "./content";
import scripts from "../../../(en)/(main)/soon-after-message/scripts";
import PageScripts from "@/components/PageScripts";
import JsonLd from "@/components/JsonLd";
import { graph, breadcrumbSchema, courseSchema, extractFaqs, faqSchema, SITE, hreflangFor } from "@/lib/seo";
import StaticHtml from "@/components/StaticHtml";

const DE = "/de/willkommensnachricht/";
const EN = "/soon-after-message/";

export const metadata = {
  title: "Schülerstimmen & Absolventen-Botschaften | Adhiroha",
  description: "Eine Botschaft der Adhiroha-Absolventen, in einer Stimme, die vielen Namen gehört. Die Schule, die Lehrer und der Mensch, der du wirst.",
  alternates: {
    canonical: DE,
    languages: hreflangFor(EN),
  },
  openGraph: {
    type: "website", siteName: "Adhiroha Yoga School", locale: "de_DE", url: `${SITE}${DE}`,
    title: "Schülerstimmen & Absolventen-Botschaften | Adhiroha", description: "Eine Botschaft der Adhiroha-Absolventen, in einer Stimme, die vielen Namen gehört. Die Schule, die Lehrer und der Mensch, der du wirst.",
    images: [{ url: "/img/adhiroha-og.jpg", width: 1200, height: 630, alt: "Adhiroha Yoga School" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Schülerstimmen & Absolventen-Botschaften | Adhiroha",
    description: "Eine Botschaft der Adhiroha-Absolventen, in einer Stimme, die vielen Namen gehört. Die Schule, die Lehrer und der Mensch, der du wirst.",
    images: ["/img/adhiroha-og.jpg"],
  },
};

const pageSchema = graph(
  faqSchema(extractFaqs(content)),
  breadcrumbSchema([{ name: "Schülerstimmen", url: DE }])
);

export default function Page() {
  return (
    <div lang="de">
      <JsonLd data={pageSchema} />
      <StaticHtml html={content} />
      <PageScripts code={scripts} />
    </div>
  );
}
