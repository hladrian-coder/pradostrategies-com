import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";

export default defineTool({
  name: "about_prado_strategies",
  title: "About Prado Strategies",
  description:
    "Return a summary of Prado Strategies: who they are, what they hold, and how to inquire.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => ({
    content: [
      {
        type: "text",
        text: [
          "Prado Strategies is a trade name of Royal Palm Elite Services LLC (Miami, Florida).",
          "It holds a private portfolio of premium Cuba-focused domain names — digital infrastructure positioned for a post-normalization Cuba across airports, private aviation, and maritime naming assets.",
          "Confidential inquiries are answered personally at contact@pradostrategies.com.",
          "Website: https://pradostrategies.com",
        ].join("\n\n"),
      },
    ],
  }),
});
