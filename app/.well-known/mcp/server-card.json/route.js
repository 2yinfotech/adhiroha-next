import { MCP_SERVER, SITE } from "@/lib/agent-data";
import { toolSummaries } from "@/lib/mcp-tools";

export const dynamic = "force-static";

/**
 * MCP Server Card (SEP-1649): tells an agent, before it connects, that this
 * site runs an MCP server, where, and what it can do. The server is
 * app/api/mcp/route.js.
 */
export function GET() {
  const card = {
    $schema: "https://static.modelcontextprotocol.io/schemas/mcp-server-card/v1.json",
    version: "1.0",
    protocolVersion: "2025-06-18",
    name: MCP_SERVER.name,
    title: MCP_SERVER.title,
    description: MCP_SERVER.description,
    serverInfo: { name: MCP_SERVER.name, title: MCP_SERVER.title, version: MCP_SERVER.version },
    iconUrl: `${SITE}/icon.png`,
    websiteUrl: `${SITE}/`,
    documentationUrl: `${SITE}/llms.txt`,
    endpoint: MCP_SERVER.endpoint,
    transport: { type: "streamable-http", endpoint: MCP_SERVER.endpoint },
    remotes: [{ type: "streamable-http", url: MCP_SERVER.endpoint }],
    authentication: { required: false, schemes: [] },
    capabilities: { tools: { listChanged: false } },
    tools: toolSummaries(),
  };
  return new Response(JSON.stringify(card, null, 2), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
