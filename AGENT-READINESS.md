# Agent readiness

What www.adhiroha.com offers AI agents, where each piece lives in the code, and
the settings outside the code that decide whether agents can actually reach them.

## In the code

| Check | Where | Notes |
|---|---|---|
| WebMCP tools | `components/WebMcpTools.jsx` | Inline `<head>` script, so the tools exist at page load (they used to wait for React hydration). Tools: `list_courses`, `get_contact_details`, `get_page_markdown`. Enquiry forms are also annotated with `toolname="send_enquiry"` for the declarative API; the browser asks the visitor before sending. |
| MCP server | `app/api/mcp/route.js`, `lib/mcp-tools.js` | Read-only, stateless Streamable HTTP at `/api/mcp/`. Same three tools. |
| MCP Server Card | `app/.well-known/mcp/server-card.json/route.js` | `/.well-known/mcp/server-card.json` (SEP-1649). |
| llms.txt | `public/llms.txt` | Includes a "For AI agents" section. |
| Markdown on `Accept: text/markdown` | `middleware.js` → `app/api/markdown/route.js` → `lib/page-markdown.js` | Also reachable directly at `/api/markdown/?path=/about-us/`. |
| Link header | `next.config.mjs` → `headers()` | Homepage: llms.txt, Markdown alternate, server card, sitemap. Other pages: llms.txt and their Markdown alternate. |
| Sitemap in robots.txt | `app/robots.js` | `Sitemap: https://www.adhiroha.com/sitemap.xml`. |
| Page size | `components/StaticHtml.jsx`, `components/PageScripts.jsx` | Page markup, page scripts, head scripts and JSON-LD are no longer copied into the React hydration payload. The homepage went from 493 KB to 242 KB of HTML; 46% less across all 222 prerendered pages. |

To check a deploy:

```bash
curl -sI -A "ClaudeBot/1.0" https://www.adhiroha.com/ | grep -iE "^(HTTP|link|content-type)"
curl -s -H "Accept: text/markdown" -D - -o /dev/null https://www.adhiroha.com/ | grep -i content-type
curl -s https://www.adhiroha.com/.well-known/mcp/server-card.json | head
curl -s https://www.adhiroha.com/api/mcp/ -H 'Content-Type: application/json' -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'
```

## Outside the code (Cloudflare / Hostinger)

**1. Do not block AI agents.** The app has no user-agent blocking. If agents get a
403 or a challenge page, it comes from the CDN or the host:

- Cloudflare → Security → Bots: turn **Bot Fight Mode** off (it cannot be given
  exceptions), and set **Block AI bots** to "Do not block".
- Cloudflare → AI Crawl Control: set the AI crawlers and assistants you want to
  **Allow**.
- If WAF custom rules or rate limits challenge bots, add a rule above them with
  action **Skip** for `cf.verified_bot_category in {"AI Crawler" "AI Search" "AI Assistant"}`.
- Hostinger hPanel: check the website's security / CDN settings for bot
  protection or AI-crawler blocking and allow them there too.

A blocked check also makes llms.txt, the Link header, Markdown and robots.txt
look missing, because the checker only sees the challenge page. Fix this first,
then re-run the scan.

**2. Let `Accept: text/markdown` reach the server.** The pages are cached at the
edge by URL (`s-maxage=3600`), and Cloudflare ignores `Accept` when caching, so
a cached HTML copy is served to an agent that asked for Markdown. Add a Cache
Rule: when `any(http.request.headers["accept"][*] contains "text/markdown")`,
**Bypass cache**. (Cloudflare's own "Markdown for Agents" setting, on plans that
have it, is an alternative.)

**3. Leave robots.txt to the site.** Cloudflare's **Managed robots.txt** (under
AI Crawl Control / Bots) adds rules that disallow AI crawlers. Turn it off so
`app/robots.js`, which allows everyone and declares the sitemap, is what agents
read.
