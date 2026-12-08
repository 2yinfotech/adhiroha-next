import "./styles.css";
import { withOpenGraph } from "@/lib/root-metadata";
import rawContent from "./content";
import scripts from "./scripts";
import PageScripts from "@/components/PageScripts";
import SectionNav from "@/components/SectionNav";
import JsonLd from "@/components/JsonLd";
import { graph, breadcrumbSchema, courseSchema, extractFaqs, faqSchema } from "@/lib/seo";
import StaticHtml from "@/components/StaticHtml";

// Not linked from anywhere yet and kept out of search and the sitemap
// (app/sitemap.js skips pages marked index: false) until launch.
export const revalidate = 86400;

const URL = "/yin-yoga-teacher-training-rishikesh/";
const FEES = { triple: 590, double: 750, single: 890 };

// Training runs the 24th to the 29th of every month (arrive 24th, leave the evening of the 29th).
function yinBatches(count = 12, now = new Date()) {
  const ist = new Date(now.getTime() + 330 * 60 * 1000);
  let y = ist.getUTCFullYear();
  let m = ist.getUTCMonth();
  if (ist.getUTCDate() > 24) m += 1;
  const pad = (n) => String(n).padStart(2, "0");
  const out = [];
  for (let i = 0; i < count; i++) {
    const sm = m + i;
    const sy = y + Math.floor(sm / 12);
    const smi = ((sm % 12) + 12) % 12;
    out.push({
      startDate: `${sy}-${pad(smi + 1)}-24`,
      endDate: `${sy}-${pad(smi + 1)}-29`,
      few: i < 2,
    });
  }
  return out;
}

const ARROW =
  '<svg width="16" height="9" viewBox="0 0 20 10" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M1 5h17M14 1l4 4-4 4"/></svg>';

function rowsHtml() {
  const monthFmt = new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric", timeZone: "UTC" });
  const rangeFmt = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
  return yinBatches()
    .map((b) => {
      const start = new Date(`${b.startDate}T00:00:00Z`);
      const end = new Date(`${b.endDate}T00:00:00Z`);
      return (
        "<tr>" +
        `<td class="mo">${monthFmt.format(start)}</td>` +
        `<td><time datetime="${b.startDate}">${rangeFmt.formatRange(start, end)}</time></td>` +
        `<td class="fee">&euro;${FEES.triple}</td>` +
        `<td class="fee">&euro;${FEES.double}</td>` +
        `<td class="fee">&euro;${FEES.single}</td>` +
        `<td><span class="seat ${b.few ? "few" : "ok"}"><i></i>${b.few ? "Filling Fast" : "Seats Available"}</span></td>` +
        `<td><a class="course-link" href="#enquire">Enquire ${ARROW}</a></td>` +
        "</tr>"
      );
    })
    .join("");
}

const renderedContent = () =>
  rawContent.replace(/<tbody id="dates-tbody"><\/tbody>/, `<tbody id="dates-tbody">${rowsHtml()}</tbody>`);

const sections = [
  { label: "Intro", target: "top" },
  { label: "Fees", target: "course-glance" },
  { label: "Subject", target: "curriculum" },
  { label: "Daily Schedule", target: "daily-rhythm" },
  { label: "Accommodation", target: "accommodation" },
  { label: "Teachers", target: "your-teachers" },
  { label: "FAQ", target: "faq" },
  { label: "Contact Us", target: "begin" }
];

export const metadata = withOpenGraph({
  title: "50 Hour Yin Yoga Teacher Training in Rishikesh | 6 Days | Adhiroha",
  description:
    "6-day, 50-hour Yin Yoga Teacher Training in Rishikesh. Fascia, meridians, sequencing and sound bath Yin, taught by a Yoga Alliance registered school. All-inclusive from €590.",
  alternates: { canonical: URL },
  robots: { index: false, follow: false }
}, { type: "article" });

const pageSchema = () => graph(
  courseSchema({
    name: "50 Hour Yin Yoga Teacher Training in Rishikesh",
    description: metadata.description,
    url: URL,
    price: FEES.triple,
    days: 6,
    startsOnDays: [24],
    styles: "Yin yoga, fascia and meridian theory, sequencing, props, sound bath Yin",
    batches: yinBatches(6),
  }),
  faqSchema(extractFaqs(rawContent)),
  breadcrumbSchema([{ name: "50 Hour Yin Yoga Teacher Training", url: URL }])
);

export default function Page() {
  return (
    <>
      <JsonLd data={pageSchema()} />
      <StaticHtml html={renderedContent()} />
      <SectionNav sections={sections} />
      <PageScripts code={scripts} />
    </>
  );
}
