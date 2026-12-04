import { CONTACT, PAGE_PATH_SCHEMA, TOOL_TEXT, courseList } from "@/lib/agent-data";
import { pageMarkdown } from "@/lib/page-markdown";

// The MCP server's tools (app/api/mcp), also listed in its server card
// (/.well-known/mcp/server-card.json). The in-browser WebMCP versions are in
// components/WebMcpTools.jsx and read the same data.

const json = (v) => ({ content: [{ type: "text", text: JSON.stringify(v, null, 2) }] });

export const MCP_TOOLS = [
  {
    name: "list_courses",
    description: TOOL_TEXT.list_courses,
    inputSchema: { type: "object", properties: {} },
    annotations: { readOnlyHint: true, openWorldHint: false },
    run: async () => json(courseList()),
  },
  {
    name: "get_contact_details",
    description: TOOL_TEXT.get_contact_details,
    inputSchema: { type: "object", properties: {} },
    annotations: { readOnlyHint: true, openWorldHint: false },
    run: async () => json(CONTACT),
  },
  {
    name: "get_page_markdown",
    description: TOOL_TEXT.get_page_markdown,
    inputSchema: PAGE_PATH_SCHEMA,
    annotations: { readOnlyHint: true, openWorldHint: false },
    run: async (args, origin) => {
      let path = typeof args?.path === "string" && args.path ? args.path : "/";
      // Accept a full www.adhiroha.com URL as well as a path.
      try {
        const u = new URL(path, "https://www.adhiroha.com");
        if (!/(^|\.)adhiroha\.com$/.test(u.hostname)) {
          return { isError: true, content: [{ type: "text", text: "Only pages of www.adhiroha.com can be read." }] };
        }
        path = u.pathname;
      } catch {
        path = "/";
      }
      const r = await pageMarkdown(path, origin);
      return r.ok
        ? { content: [{ type: "text", text: r.markdown }] }
        : { isError: true, content: [{ type: "text", text: `${r.error} (HTTP ${r.status}) for ${path}` }] };
    },
  },
];

export const toolSummaries = () =>
  MCP_TOOLS.map(({ name, description, inputSchema, annotations }) => ({ name, description, inputSchema, annotations }));
