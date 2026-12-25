import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";
import { renderMarkdownForPath } from "./lib/markdown";
import { prefersMarkdown } from "./lib/content-negotiation";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!body.includes('"unhandled":true') || !body.includes('"message":"HTTPError"')) {
    return response;
  }

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    try {
      const url = new URL(request.url);

      if (request.method === "GET" && prefersMarkdown(request.headers.get("accept"))) {
        const markdown = renderMarkdownForPath(url.pathname);
        if (markdown !== undefined) {
          return new Response(markdown, {
            headers: {
              "content-type": "text/markdown; charset=utf-8",
              "link": `<${url.origin}${url.pathname}>; rel="alternate"; type="text/html"`,
            },
          });
        }
      }

      const handler = await getServerEntry();
      let response = await handler.fetch(request, env, ctx);
      response = await normalizeCatastrophicSsrResponse(response);

      if (request.method === "GET" && url.pathname === "/" && (response.headers.get("content-type") ?? "").includes("text/html")) {
        const headers = new Headers(response.headers);
        headers.append(
          "link",
          `<${url.origin}/llms.txt>; rel="alternate"; type="text/plain", <${url.origin}/>; rel="alternate"; type="text/markdown"`,
        );
        response = new Response(response.body, { status: response.status, statusText: response.statusText, headers });
      }

      return response;
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};
