import { MCP_SERVER } from "@/lib/agent-data";
import { MCP_TOOLS, toolSummaries } from "@/lib/mcp-tools";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

/**
 * A small, read-only Model Context Protocol server (Streamable HTTP transport,
 * stateless): https://www.adhiroha.com/api/mcp/
 *
 * The same three tools the pages register for in-browser agents (WebMCP), for
 * agents that connect from outside a browser. Nothing here writes, books or
 * pays, so there is no session, no auth and no server-to-client stream — every
 * POST gets a single JSON answer. Advertised by the server card at
 * /.well-known/mcp/server-card.json.
 */
const PROTOCOL_VERSIONS = ["2025-11-25", "2025-06-18", "2025-03-26", "2024-11-05"];

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Accept, Mcp-Protocol-Version, Mcp-Session-Id",
  "Cache-Control": "no-store",
};

const reply = (body, status = 200) =>
  new Response(body === null ? null : JSON.stringify(body), {
    status,
    headers: body === null ? CORS : { ...CORS, "Content-Type": "application/json" },
  });

const ok = (id, result) => ({ jsonrpc: "2.0", id, result });
const fail = (id, code, message) => ({ jsonrpc: "2.0", id: id ?? null, error: { code, message } });

async function handle(msg, origin) {
  if (!msg || msg.jsonrpc !== "2.0" || typeof msg.method !== "string") {
    return fail(msg?.id, -32600, "Invalid Request");
  }
  const { id, method, params } = msg;
  // A notification (no id) gets no response.
  if (id === undefined) return null;

  switch (method) {
    case "initialize": {
      const asked = params?.protocolVersion;
      return ok(id, {
        protocolVersion: PROTOCOL_VERSIONS.includes(asked) ? asked : PROTOCOL_VERSIONS[0],
        capabilities: { tools: { listChanged: false } },
        serverInfo: { name: MCP_SERVER.name, title: MCP_SERVER.title, version: MCP_SERVER.version },
        instructions: MCP_SERVER.description,
      });
    }
    case "ping":
      return ok(id, {});
    case "tools/list":
      return ok(id, { tools: toolSummaries() });
    case "tools/call": {
      const tool = MCP_TOOLS.find((t) => t.name === params?.name);
      if (!tool) return fail(id, -32602, `Unknown tool: ${params?.name}`);
      try {
        return ok(id, await tool.run(params?.arguments || {}, origin));
      } catch {
        return ok(id, { isError: true, content: [{ type: "text", text: "The tool failed; please try again." }] });
      }
    }
    default:
      return fail(id, -32601, `Method not found: ${method}`);
  }
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return reply(fail(null, -32700, "Parse error"), 400);
  }
  const origin = request.nextUrl.origin;
  if (Array.isArray(body)) {
    const out = (await Promise.all(body.map((m) => handle(m, origin)))).filter(Boolean);
    return out.length ? reply(out) : reply(null, 202);
  }
  const out = await handle(body, origin);
  return out ? reply(out) : reply(null, 202);
}

// Stateless: no server-initiated stream to open, and no session to end.
export function GET() {
  return reply(fail(null, -32000, "This server does not offer an SSE stream; POST JSON-RPC messages instead."), 405);
}

export function DELETE() {
  return reply(null, 405);
}

export function OPTIONS() {
  return reply(null, 204);
}
