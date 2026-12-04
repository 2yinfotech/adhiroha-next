import TurndownService from "turndown";

// Markdown copy of a page of this site, for AI agents. Used by /api/markdown
// (and, through middleware.js, by any page asked for with Accept: text/markdown)
// and by the MCP server's get_page_markdown tool (app/api/mcp).

export const PATH_OK = /^\/(?!\/)[A-Za-z0-9\-._~/%]*$/;
const td = new TurndownService({ headingStyle: "atx", codeBlockStyle: "fenced", bulletListMarker: "-" });
td.remove(["script", "style", "noscript", "svg", "header", "footer", "nav", "form", "iframe", "button", "template"]);
td.remove((node) => /\b(wa-float|hd-drawer|drawer)\b/.test(node.getAttribute?.("class") || ""));
// Images become their alt text: the picture costs tokens and tells an agent nothing.
td.addRule("imgAlt", {
  filter: "img",
  replacement: (_c, node) => {
    const alt = (node.getAttribute("alt") || "").trim();
    return alt ? `[Image: ${alt}]` : "";
  },
});

/**
 * Render `path` through the site itself and convert it.
 * Returns { ok: true, markdown, canonical } or { ok: false, status, error }.
 */
export async function pageMarkdown(path, origin) {
  if (!PATH_OK.test(path) || path.startsWith("/api/")) {
    return { ok: false, status: 400, error: "Bad path" };
  }
  let res;
  try {
    res = await fetch(new URL(path, origin), {
      headers: { Accept: "text/html" },
      redirect: "follow",
      cache: "no-store",
    });
  } catch {
    return { ok: false, status: 502, error: "Page could not be rendered" };
  }
  if (!res.ok || !(res.headers.get("content-type") || "").includes("text/html")) {
    return { ok: false, status: res.status === 200 ? 404 : res.status, error: "Not found" };
  }

  const html = await res.text();
  const title = (/<title>([^<]*)<\/title>/i.exec(html) || [])[1] || "";
  const desc = (/<meta name="description" content="([^"]*)"/i.exec(html) || [])[1] || "";
  const body = (/<body[^>]*>([\s\S]*)<\/body>/i.exec(html) || [, html])[1]
    // The React payload, and the inert copies of page scripts, ride in
    // <script> tags; drop them before parsing.
    .replace(/<script\b[\s\S]*?<\/script>/gi, "");

  const md = td.turndown(body).replace(/\n{3,}/g, "\n\n").trim();
  // Report the page the redirects landed on, not the one asked for.
  const finalPath = new URL(res.url || path, origin).pathname;
  const canonical = `https://www.adhiroha.com${finalPath}`;
  const head = [`# ${decode(title)}`, desc && `> ${decode(desc)}`, `Source: ${canonical}`]
    .filter(Boolean)
    .join("\n\n");
  return { ok: true, markdown: `${head}\n\n${md}\n`, canonical };
}

function decode(s) {
  return s.replace(/&amp;/g, "&").replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">");
}
