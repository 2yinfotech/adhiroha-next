import { createHash } from "node:crypto";
import StaticHtmlClient from "@/components/StaticHtmlClient";
import { putStaticHtml } from "@/lib/static-html-store";

/**
 * `<div dangerouslySetInnerHTML>` for a large, static block of markup — without
 * sending it twice.
 *
 * Every page here is a big HTML string rendered into a div. A server component
 * that does that puts the string in the served HTML *and* again, JSON-escaped,
 * in the React payload (`self.__next_f.push(...)`) at the bottom of the page,
 * so React can hydrate. On the homepage that was 290 KB of a 493 KB document,
 * paid by every visitor and by every AI agent that reads the page.
 *
 * React never needs that copy: nothing in these blocks is a React component,
 * and hydration leaves a dangerouslySetInnerHTML node's existing DOM alone. So
 * the string goes to the HTML render through a process-local hand-off (see
 * lib/static-html-store.js) and only a 16-character key goes in the payload.
 *
 * `as="script"` does the same for an inline <script> (see InlineScript below):
 * the browser runs it from the HTML as it parses, exactly as before.
 *
 * HTML comments in the markup (section banners from the original templates)
 * are dropped on the way: nobody sees them and every agent pays for them.
 *
 * Small strings are not worth the indirection and render the ordinary way.
 */
const MIN_LENGTH = 512;
const COMMENT = /<!--(?!\[if)[\s\S]*?-->/g;

export default function StaticHtml({ html, as: Tag = "div", className, type }) {
  let markup = html == null ? "" : String(html);
  if (Tag !== "script") markup = markup.replace(COMMENT, "");
  if (markup.length < MIN_LENGTH) {
    return <Tag className={className} type={type} dangerouslySetInnerHTML={{ __html: markup }} />;
  }
  const key = createHash("sha256").update(markup).digest("base64url").slice(0, 16);
  putStaticHtml(key, markup);
  return <StaticHtmlClient htmlKey={key} as={Tag} className={className} type={type} />;
}

/** An inline <script> whose source stays out of the React payload. */
export function InlineScript({ code, type }) {
  return <StaticHtml as="script" type={type} html={code} />;
}
