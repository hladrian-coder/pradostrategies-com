import { defineMcp } from "@lovable.dev/mcp-js";
import aboutTool from "./tools/about";
import inquireTool from "./tools/inquire";

export default defineMcp({
  name: "prado-strategies-mcp",
  title: "Prado Strategies",
  version: "0.1.0",
  instructions:
    "Public information about Prado Strategies — a private portfolio of premium Cuba-focused domain names. Use `about_prado_strategies` for an overview and `inquiry_contact` to retrieve the confidential inquiry email.",
  tools: [aboutTool, inquireTool],
});
