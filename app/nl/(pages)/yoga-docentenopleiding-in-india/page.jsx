// Dutch YTTC hub page — reuses the English page's CSS/JS unchanged; only the copy differs.
import "../../../(en)/(main)/yoga-teacher-training-course-rishikesh-india/styles.css";
import content from "./content";
import scripts from "../../../(en)/(main)/yoga-teacher-training-course-rishikesh-india/scripts";
import PageScripts from "@/components/PageScripts";
import JsonLd from "@/components/JsonLd";
import { graph, breadcrumbSchema, courseSchema, extractFaqs, faqSchema, SITE, courseFacts, hreflangFor } from "@/lib/seo";
import StaticHtml from "@/components/StaticHtml";

const NL = "/nl/yoga-docentenopleiding-in-india/";
const EN = "/yoga-teacher-training-course-rishikesh-india/";

export const metadata = {
  title: "Yoga-docentenopleiding in India | YTTC 200, 300 en 500 Uur in Rishikesh | Adhiroha",
  description:
    "Yoga-docentenopleiding in India bij Adhiroha, Rishikesh, residentiële cursussen van 200, 300 en 500 uur, geregistreerd bij Yoga Alliance. Meer dan 3.000 studenten uit ruim 70 landen. All-inclusive prijs, internationaal erkende certificering.",
  keywords: [
    "yoga-docentenopleiding in india",
    "yoga-docentenopleiding in rishikesh",
    "200-uur yoga-docentenopleiding india",
    "300-uur yoga-docentenopleiding",
    "500-uur yoga-docentenopleiding rishikesh",
    "yoga ttc india",
  ],
  alternates: {
    canonical: NL,
    languages: hreflangFor(EN),
  },
  openGraph: {
    type: "website", siteName: "Adhiroha Yoga School", locale: "nl_NL", url: `${SITE}${NL}`,
    title: "Yoga-docentenopleiding in India | YTTC 200, 300 en 500 Uur in Rishikesh",
    description:
      "Bij Yoga Alliance geregistreerde yoga-docentenopleidingen van 200, 300 en 500 uur in Rishikesh, India. All-inclusive, internationaal erkende certificering.",
    images: [{ url: "/img/adhiroha-og.jpg", width: 1200, height: 630, alt: "Adhiroha Yoga School" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Yoga-docentenopleiding in India | YTTC 200, 300 en 500 Uur in Rishikesh",
    description: "Bij Yoga Alliance geregistreerde yoga-docentenopleidingen van 200, 300 en 500 uur in Rishikesh, India. All-inclusive, internationaal erkende certificering.",
    images: ["/img/adhiroha-og.jpg"],
  },
};

const pageSchema = graph(
  courseSchema({
    name: "200-Uur Yoga-docentenopleiding in Rishikesh, India",
    description:
      "Residentiële 200-uur yoga-docentenopleiding van een bij Yoga Alliance geregistreerde school in Rishikesh, India, de basis voor beginners in asana, pranayama, anatomie, filosofie en lespraktijk.",
    url: "/nl/200-uur-yoga-docentenopleiding-rishikesh/",
    price: 1275,
    days: 24,
    styles: "Hatha, ashtanga vinyasa en yin yoga",
  ...courseFacts("/200-hour-yoga-teacher-training-course-rishikesh/")}),
  courseSchema({
    name: "300-Uur Yoga-docentenopleiding in Rishikesh, India",
    description:
      "Gevorderde residentiële 300-uur yoga-docentenopleiding in Rishikesh, India voor afgestudeerden van 200 uur, die het pad naar RYT 500 voltooit.",
    url: "/nl/300-uur-yoga-docentenopleiding-rishikesh/",
    price: 1500,
    days: 30,
    styles: "Hatha, ashtanga vinyasa en uitlijning",
  ...courseFacts("/300-hour-yoga-teacher-training-course-rishikesh/")}),
  courseSchema({
    name: "500-Uur Yoga-docentenopleiding in Rishikesh, India",
    description:
      "Residentiële 500-uur yoga-docentenopleiding in Rishikesh, India, de complete onderdompeling van 60 dagen die het programma van 200 en 300 uur combineert, van beginner tot masterniveau.",
    url: "/nl/500-uur-yoga-docentenopleiding-rishikesh/",
    price: 2790,
    days: 60,
    styles: "Hatha, ashtanga, yin en uitlijning",
  ...courseFacts("/500-hour-yoga-teacher-training-course-rishikesh/")}),
  faqSchema(extractFaqs(content)),
  breadcrumbSchema([{ name: "Yoga-docentenopleiding in India", url: NL }])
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
