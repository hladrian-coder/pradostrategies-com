import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import mcp from "@/lib/mcp/index";
import { site } from "@/content/site";

const ENDPOINT = `${site.origin}/mcp`;

export const Route = createFileRoute("/.well-known/mcp/server-card.json")({
  server: {
    handlers: {
      GET: async () => {
        const card = {
          name: mcp.name,
          title: mcp.title,
          version: mcp.version,
          description: mcp.instructions,
          websiteUrl: site.origin,
          documentationUrl: `${site.origin}/llms.txt`,
          protocolVersion: "2025-06-18",
          supportedProtocolVersions: ["2025-11-25", "2025-06-18", "2025-03-26", "2024-11-05", "2024-10-07"],
          endpoint: ENDPOINT,
          url: ENDPOINT,
          transport: { type: "streamable-http", endpoint: ENDPOINT },
          serverInfo: { name: mcp.name, title: mcp.title, version: mcp.version },
          authentication: { required: false },
          capabilities: { tools: { listChanged: false } },
          tools: mcp.tools.map((tool) => ({
            name: tool.name,
            title: tool.title,
            description: tool.description,
          })),
        };
        return new Response(JSON.stringify(card, null, 2), {
          headers: {
            "Content-Type": "application/json",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
