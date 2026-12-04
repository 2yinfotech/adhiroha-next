// What the site tells AI agents about itself, in one place: the in-browser
// WebMCP tools (components/WebMcpTools.jsx), the MCP server (app/api/mcp) and
// its server card (/.well-known/mcp/server-card.json) all read from here.
//
// Fees are left to the course pages, which are the only place they are kept;
// copying them here would let the two drift apart. Start days mirror
// COURSE_FACTS in lib/seo.js.

export const SITE = "https://www.adhiroha.com";

export const COURSES = [
  ["200 hour yoga teacher training", "/200-hour-yoga-teacher-training-course-rishikesh/", [1]],
  ["300 hour yoga teacher training", "/300-hour-yoga-teacher-training-course-rishikesh/", [1]],
  ["500 hour yoga teacher training", "/500-hour-yoga-teacher-training-course-rishikesh/", [1]],
  ["Hatha & Yin teacher training", "/hatha-teacher-training-course-rishikesh/", [1]],
  ["Ashtanga & Vinyasa teacher training", "/ashtanga-teacher-training-course-rishikesh/", [1]],
  ["Pranayama & Meditation teacher training", "/pranayama-teacher-training-course-rishikesh/", [1]],
  ["Sound Healing & Therapy teacher training", "/sound-healing-ttc-rishikesh/", [24]],
  ["Sadhana Immersion Programme", "/sadhana-immersion-programme/", [1, 15]],
];

const ordinal = (d) => d + (d === 1 ? "st" : d === 2 ? "nd" : d === 3 ? "rd" : "th");

export function courseList() {
  return COURSES.map(([name, path, days]) => ({
    name,
    url: SITE + path,
    batches_start: `${days.map(ordinal).join(" and ")} of every month`,
  }));
}

export const CONTACT = {
  name: "Adhiroha",
  address: "Adhiroha Yoga School, Adhiroha Ashram, Upper Tapovan, Rishikesh, Uttarakhand 249137, India",
  phone: "+91 99990 48900",
  whatsapp: "https://api.whatsapp.com/send?phone=919999048900",
  email: "info@adhiroha.com",
  apply: `${SITE}/student-admission-panel/`,
  contact_page: `${SITE}/contact-us/`,
};

export const TOOL_TEXT = {
  list_courses:
    "List the courses offered by Adhiroha, a Yoga Alliance registered yoga school in Upper Tapovan, Rishikesh, India, with each course's page and the day of the month batches start. Fees and syllabus are on each course page.",
  get_contact_details: "Get Adhiroha's address, phone, WhatsApp, email and the page for applying to a course.",
  get_page_markdown:
    "Read any page of www.adhiroha.com as Markdown (course fees, syllabus, accommodation, FAQs, blog posts). Pass the page path, e.g. /200-hour-yoga-teacher-training-course-rishikesh/.",
};

export const PAGE_PATH_SCHEMA = {
  type: "object",
  properties: {
    path: {
      type: "string",
      description: "Path of the page on www.adhiroha.com, starting with / (e.g. /about-us/). Defaults to the homepage.",
    },
  },
};

export const MCP_SERVER = {
  name: "com.adhiroha/site",
  title: "Adhiroha Yoga School",
  version: "1.0.0",
  description:
    "Read-only tools for Adhiroha, a yoga teacher training school in Rishikesh, India: its courses and batch start days, contact details, and any page of the website as Markdown.",
  endpoint: `${SITE}/api/mcp/`,
};
