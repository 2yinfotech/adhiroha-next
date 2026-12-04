// Italian Formazione Sonoterapia page — reuses the English page's CSS/JS unchanged; only the copy differs.
import "../../../(en)/(main)/sound-healing-ttc-rishikesh/styles.css";
import content from "./content";
import scripts from "../../../(en)/(main)/sound-healing-ttc-rishikesh/scripts";
import PageScripts from "@/components/PageScripts";
import JsonLd from "@/components/JsonLd";
import { graph, breadcrumbSchema, courseSchema, extractFaqs, faqSchema, SITE, courseFacts, hreflangFor } from "@/lib/seo";
import StaticHtml from "@/components/StaticHtml";

const IT = "/it/formazione-sonoterapia-rishikesh/";
const EN = "/sound-healing-ttc-rishikesh/";

export const metadata = {
  title: "Formazione in Guarigione del Suono a Rishikesh | Adhiroha",
  description: "Formazione Insegnanti in Guarigione del Suono e Terapia di 6 giorni a Rishikesh. Ciotole tibetane, gong e scienza vedica del suono, in una scuola registrata Yoga Alliance.",
  alternates: {
    canonical: IT,
    languages: hreflangFor(EN),
  },
  openGraph: {
    type: "website", siteName: "Adhiroha Yoga School", locale: "it_IT", url: `${SITE}${IT}`,
    title: "Formazione in Guarigione del Suono a Rishikesh | Adhiroha", description: "Formazione Insegnanti in Guarigione del Suono e Terapia di 6 giorni a Rishikesh. Ciotole tibetane, gong e scienza vedica del suono, in una scuola registrata Yoga Alliance.",
    images: [{ url: "/img/adhiroha-og.jpg", width: 1200, height: 630, alt: "Adhiroha Yoga School" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Formazione in Guarigione del Suono a Rishikesh | Adhiroha",
    description: "Formazione Insegnanti in Guarigione del Suono e Terapia di 6 giorni a Rishikesh. Ciotole tibetane, gong e scienza vedica del suono, in una scuola registrata Yoga Alliance.",
    images: ["/img/adhiroha-og.jpg"],
  },
};

const pageSchema = graph(
  courseSchema({ name: "Formazione Insegnanti in Guarigione del Suono e Terapia a Rishikesh", description: metadata.description, url: IT, price: 690, days: 6, styles: "Ciotole tibetane, gong, canto dei mantra, sonoterapia" , ...courseFacts("/sound-healing-ttc-rishikesh/")}),
  faqSchema(extractFaqs(content)),
  breadcrumbSchema([{ name: "Formazione in Guarigione del Suono", url: IT }])
);

export default function Page() {
  return (
    <div lang="it">
      <JsonLd data={pageSchema} />
      <StaticHtml html={content} />
      <PageScripts code={scripts} />
    </div>
  );
}
