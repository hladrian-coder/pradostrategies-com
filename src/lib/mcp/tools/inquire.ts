import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";

export default defineTool({
  name: "inquiry_contact",
  title: "Inquiry contact",
  description:
    "Return the confidential inquiry contact details for Prado Strategies.",
  inputSchema: {
    topic: z
      .string()
      .optional()
      .describe("Optional topic or domain of interest to include in the reply."),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: ({ topic }) => {
    const line = topic
      ? `For inquiries regarding "${topic}", write to contact@pradostrategies.com.`
      : `Confidential inquiries are answered personally at contact@pradostrategies.com.`;
    return { content: [{ type: "text", text: line }] };
  },
});
