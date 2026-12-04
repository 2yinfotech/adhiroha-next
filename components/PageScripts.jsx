import { createHash } from "node:crypto";
import PageScriptsClient from "@/components/PageScriptsClient";
import { putStaticHtml } from "@/lib/static-html-store";

/**
 * Runs a page's original inline JavaScript once React has hydrated — see
 * components/PageScriptsClient.jsx for how it is executed.
 *
 * The code used to travel as a prop, which put every page's script (27 KB on
 * the homepage) in the React payload, JSON-escaped. Large scripts now ride in
 * the HTML as an inert <script type="text/plain"> and only a key goes in the
 * payload, the same hand-off components/StaticHtml.jsx uses for page markup.
 */
const MIN_LENGTH = 1024;

export default function PageScripts({ code }) {
  const source = code == null ? "" : String(code);
  if (source.length < MIN_LENGTH) return <PageScriptsClient code={source} />;
  // "</" would end the <script> element early. "<\/" means the same thing
  // inside a JavaScript string or regex, which is the only place it occurs.
  const safe = source.replace(/<\//g, "<\\/");
  const key = createHash("sha256").update(safe).digest("base64url").slice(0, 16);
  putStaticHtml(key, safe);
  return <PageScriptsClient codeKey={key} />;
}
