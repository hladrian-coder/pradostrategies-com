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
          "Prado Strategies (Miami, Florida).",
          "It is an independent, privately held strategic digital asset holding company focused on Cuba-related aviation, maritime, experiences, business intelligence, and corporate brand assets. It takes a selective, long-term approach without predicting economic or political outcomes.",
          "Confidential inquiries are answered personally at contact@pradostrategies.com.",
          "Website: https://pradostrategies.com",
        ].join("\n\n"),
      },
    ],
  }),
});
