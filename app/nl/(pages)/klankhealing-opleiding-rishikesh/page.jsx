// Dutch sound-healing TTC page — reuses the English page's CSS/JS unchanged; only the copy differs.
import "../../../(en)/(main)/sound-healing-ttc-rishikesh/styles.css";
import content from "./content";
import scripts from "../../../(en)/(main)/sound-healing-ttc-rishikesh/scripts";
import PageScripts from "@/components/PageScripts";
import JsonLd from "@/components/JsonLd";
import { graph, breadcrumbSchema, courseSchema, extractFaqs, faqSchema, SITE, courseFacts, hreflangFor } from "@/lib/seo";
import StaticHtml from "@/components/StaticHtml";

const NL = "/nl/klankhealing-opleiding-rishikesh/";
const EN = "/sound-healing-ttc-rishikesh/";

export const metadata = {
  title: "Klankhealing-opleiding in Rishikesh | 6 Dagen | Adhiroha",
  description:
    "Zesdaagse residentiële klankhealing- en therapie-docentenopleiding in Rishikesh, Tibetaanse klankschalen, gongs en Vedische klankwetenschap, niveau 1, 2 en 3. Vanaf € 690 all-inclusive.",
  alternates: {
    canonical: NL,
    languages: hreflangFor(EN),
  },
  openGraph: {
    type: "website", siteName: "Adhiroha Yoga School", locale: "nl_NL", url: `${SITE}${NL}`,
    title: "Klankhealing-opleiding in Rishikesh | 6 Dagen | Adhiroha",
    description: "Zesdaagse residentiële klankhealing- en therapie-docentenopleiding in Rishikesh, Tibetaanse klankschalen, gongs en Vedische klankwetenschap, niveau 1, 2 en 3. Vanaf € 690 all-inclusive.",
    images: [{ url: "/img/adhiroha-og.jpg", width: 1200, height: 630, alt: "Adhiroha Yoga School" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Klankhealing-opleiding in Rishikesh | 6 Dagen | Adhiroha",
    description: "Zesdaagse residentiële klankhealing- en therapie-docentenopleiding in Rishikesh, Tibetaanse klankschalen, gongs en Vedische klankwetenschap, niveau 1, 2 en 3. Vanaf € 690 all-inclusive.",
    images: ["/img/adhiroha-og.jpg"],
  },
};

const pageSchema = graph(
  courseSchema({
    name: "Klankhealing- en Therapie-docentenopleiding in Rishikesh",
    description: metadata.description,
    url: NL,
    price: 690,
    days: 6,
    styles: "Tibetaanse klankschalen, gongs, Vedische klankwetenschap, chakrabalans, meditatie",
  ...courseFacts("/sound-healing-ttc-rishikesh/")}),
  faqSchema(extractFaqs(content)),
  breadcrumbSchema([{ name: "Klankhealing-opleiding", url: NL }])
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
