import { pageMarkdown } from "@/lib/page-markdown";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

/**
 * A Markdown copy of any page, for AI agents.
 *
 * Agents pay per token, and even a trimmed page here is a few hundred KB of
 * HTML for ~45 KB of words. This renders the page as usual, drops the header,
 * menus, footer, forms, scripts and icons, and returns the rest as Markdown
 * (lib/page-markdown.js).
 *
 * Reached two ways:
 *  - directly, /api/markdown/?path=/about-us/, which every page advertises in
 *    its Link header;
 *  - through middleware.js, which rewrites a page request sent with
 *    `Accept: text/markdown` here. That only happens on a Cloudflare cache
 *    miss: Cloudflare caches pages by URL and ignores Accept, so the Link
 *    header is the dependable route (see AGENT-READINESS.md).
 *
 * `no-store` matters: if Cloudflare ever stored a Markdown answer under a page
 * URL, every browser would be served Markdown.
 */
export async function GET(request) {
  const path = request.nextUrl.searchParams.get("path") || "/";
  const result = await pageMarkdown(path, request.nextUrl.origin);
  if (!result.ok) {
    return new Response(`${result.error}\n`, {
      status: result.status,
      headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
    });
  }
  return new Response(result.markdown, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "no-store",
      Vary: "Accept",
      Link: `<${result.canonical}>; rel="canonical"`,
      "X-Robots-Tag": "noindex",
    },
  });
}
