import { InlineScript } from "@/components/StaticHtml";

// Renders a JSON-LD block. Server component — the markup ships in the initial
// HTML so crawlers see it without executing JavaScript.
// InlineScript keeps the JSON out of the React payload (components/StaticHtml).
export default function JsonLd({ data }) {
  if (!data) return null;
  // JSON.stringify output is escaped for the one sequence that could break out
  // of a <script> block.
  return <InlineScript type="application/ld+json" code={JSON.stringify(data).replace(/</g, "\\u003c")} />;
}
