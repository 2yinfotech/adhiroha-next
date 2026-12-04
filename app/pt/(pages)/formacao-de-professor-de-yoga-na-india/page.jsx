// Portuguese YTTC hub page — reuses the English page's CSS/JS unchanged; only the copy differs.
import "../../../(en)/(main)/yoga-teacher-training-course-rishikesh-india/styles.css";
import content from "./content";
import scripts from "../../../(en)/(main)/yoga-teacher-training-course-rishikesh-india/scripts";
import PageScripts from "@/components/PageScripts";
import JsonLd from "@/components/JsonLd";
import { graph, breadcrumbSchema, courseSchema, extractFaqs, faqSchema, SITE, courseFacts, hreflangFor } from "@/lib/seo";
import StaticHtml from "@/components/StaticHtml";

const PT = "/pt/formacao-de-professor-de-yoga-na-india/";
const EN = "/yoga-teacher-training-course-rishikesh-india/";

export const metadata = {
  title: "Formação de Professor de Yoga na Índia | YTTC 200, 300 e 500 Horas em Rishikesh | Adhiroha",
  description:
    "Formação de professor de yoga na Índia com a Adhiroha, Rishikesh, cursos residenciais de 200, 300 e 500 horas registrados na Yoga Alliance. Mais de 3.000 alunos de mais de 70 países. Valor com tudo incluído e certificação reconhecida internacionalmente.",
  keywords: [
    "formação de professor de yoga na índia",
    "formação de professor de yoga em rishikesh",
    "formação de professor de yoga 200 horas índia",
    "formação de professor de yoga 300 horas",
    "formação de professor de yoga 500 horas rishikesh",
    "yoga ttc índia",
  ],
  alternates: {
    canonical: PT,
    languages: hreflangFor(EN),
  },
  openGraph: {
    type: "website", siteName: "Adhiroha Yoga School", locale: "pt_BR", url: `${SITE}${PT}`,
    title: "Formação de Professor de Yoga na Índia | YTTC 200, 300 e 500 Horas em Rishikesh",
    description:
      "Formações de professor de yoga de 200, 300 e 500 horas registradas na Yoga Alliance em Rishikesh, Índia. Tudo incluído, certificação reconhecida internacionalmente.",
    images: [{ url: "/img/adhiroha-og.jpg", width: 1200, height: 630, alt: "Adhiroha Yoga School" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Formação de Professor de Yoga na Índia | YTTC 200, 300 e 500 Horas em Rishikesh",
    description: "Formações de professor de yoga de 200, 300 e 500 horas registradas na Yoga Alliance em Rishikesh, Índia. Tudo incluído, certificação reconhecida internacionalmente.",
    images: ["/img/adhiroha-og.jpg"],
  },
};

const pageSchema = graph(
  courseSchema({
    name: "Formação de Professor de Yoga de 200 Horas em Rishikesh, Índia",
    description:
      "Curso residencial de formação de professor de yoga de 200 horas registrado na Yoga Alliance em Rishikesh, Índia, a base para iniciantes em asana, pranayama, anatomia, filosofia e prática de ensino.",
    url: "/pt/200-horas-formacao-de-professor-de-yoga-rishikesh/",
    price: 1275,
    days: 24,
    styles: "Hatha, Ashtanga Vinyasa e Yin yoga",
  ...courseFacts("/200-hour-yoga-teacher-training-course-rishikesh/")}),
  courseSchema({
    name: "Formação de Professor de Yoga de 300 Horas em Rishikesh, Índia",
    description:
      "Curso residencial avançado de formação de professor de yoga de 300 horas em Rishikesh, Índia, para formados de 200 horas, completando o caminho até o RYT 500.",
    url: "/pt/300-horas-formacao-de-professor-de-yoga-rishikesh/",
    price: 1500,
    days: 30,
    styles: "Hatha, Ashtanga Vinyasa e alinhamento",
  ...courseFacts("/300-hour-yoga-teacher-training-course-rishikesh/")}),
  courseSchema({
    name: "Formação de Professor de Yoga de 500 Horas em Rishikesh, Índia",
    description:
      "Curso residencial de formação de professor de yoga de 500 horas em Rishikesh, Índia, a imersão completa de 60 dias que combina os programas de 200 e 300 horas, do nível iniciante ao avançado.",
    url: "/pt/500-horas-formacao-de-professor-de-yoga-rishikesh/",
    price: 2790,
    days: 60,
    styles: "Hatha, Ashtanga, Yin e alinhamento",
  ...courseFacts("/500-hour-yoga-teacher-training-course-rishikesh/")}),
  faqSchema(extractFaqs(content)),
  breadcrumbSchema([{ name: "Formação de professor de yoga na Índia", url: PT }])
);

export default function Page() {
  return (
    <div lang="pt">
      <JsonLd data={pageSchema} />
      <StaticHtml html={content} />
      <PageScripts code={scripts} />
    </div>
  );
}
