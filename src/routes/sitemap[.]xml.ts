import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { categories } from "@/content/portfolio";
import { insights, isPublished } from "@/content/insights";

const BASE_URL = "https://pradostrategies.com";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const entries = [
          { path: "/", changefreq: "weekly", priority: "1.0" },
          { path: "/portfolio", changefreq: "monthly", priority: "0.9" },
          { path: "/portfolio/airports", changefreq: "monthly", priority: "0.8" },
          { path: "/portfolio/private-aviation", changefreq: "monthly", priority: "0.8" },
          { path: "/portfolio/maritime", changefreq: "monthly", priority: "0.8" },
          { path: "/approach", changefreq: "monthly", priority: "0.7" },
          { path: "/investment-thesis", changefreq: "monthly", priority: "0.8" },
          { path: "/insights", changefreq: "monthly", priority: "0.8" },
          { path: "/about", changefreq: "monthly", priority: "0.7" },
          { path: "/contact", changefreq: "monthly", priority: "0.7" },
          ...categories.filter((category) => category.id !== "maritime").map((category) => ({ path: category.path, changefreq: "monthly", priority: "0.8" })),
          ...insights.filter(isPublished).map((insight) => ({ path: `/insights/${insight.slug}`, changefreq: "monthly", priority: "0.7" })),
        ];
        const urls = entries.map(
          (e) =>
            `  <url>\n    <loc>${BASE_URL}${e.path}</loc>\n    <changefreq>${e.changefreq}</changefreq>\n    <priority>${e.priority}</priority>\n  </url>`,
        );
        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...urls,
          `</urlset>`,
        ].join("\n");
        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
