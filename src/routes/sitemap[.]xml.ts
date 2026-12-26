import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { categories } from "@/content/portfolio";
import { insights, isPublished } from "@/content/insights";

const BASE_URL = "https://pradostrategies.com";

// Last-modified dates for routes, tracked by hand against the source files
// that drive each page's content. Update an entry's date when the page (or,
// for portfolio routes, src/content/portfolio.ts) actually changes.
const PAGE_LASTMOD = "2026-11-29";
const CONTENT_LASTMOD = "2026-11-29"; // src/content/portfolio.ts
const STATIC_LASTMOD = "2026-11-27"; // approach, investment-thesis, insights, about, contact
const TERMS_LASTMOD = "2026-12-25"; // terms
const CUBA_ADVISORY_LASTMOD = "2026-12-26"; // services/cuba-advisory

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const entries = [
          { path: "/", changefreq: "weekly", priority: "1.0", lastmod: PAGE_LASTMOD },
          { path: "/portfolio", changefreq: "monthly", priority: "0.9", lastmod: CONTENT_LASTMOD },
          { path: "/portfolio/airports", changefreq: "monthly", priority: "0.8", lastmod: CONTENT_LASTMOD },
          { path: "/portfolio/private-aviation", changefreq: "monthly", priority: "0.8", lastmod: CONTENT_LASTMOD },
          { path: "/portfolio/maritime", changefreq: "monthly", priority: "0.8", lastmod: CONTENT_LASTMOD },
          { path: "/approach", changefreq: "monthly", priority: "0.7", lastmod: STATIC_LASTMOD },
          { path: "/investment-thesis", changefreq: "monthly", priority: "0.8", lastmod: STATIC_LASTMOD },
          { path: "/insights", changefreq: "monthly", priority: "0.8", lastmod: STATIC_LASTMOD },
          { path: "/about", changefreq: "monthly", priority: "0.7", lastmod: STATIC_LASTMOD },
          { path: "/contact", changefreq: "monthly", priority: "0.7", lastmod: STATIC_LASTMOD },
          { path: "/services/cuba-advisory", changefreq: "monthly", priority: "0.8", lastmod: CUBA_ADVISORY_LASTMOD },
          { path: "/terms", changefreq: "yearly", priority: "0.3", lastmod: TERMS_LASTMOD },
          ...categories.filter((category) => category.id !== "maritime").map((category) => ({ path: category.path, changefreq: "monthly", priority: "0.8", lastmod: CONTENT_LASTMOD })),
          ...insights.filter(isPublished).map((insight) => ({ path: `/insights/${insight.slug}`, changefreq: "monthly", priority: "0.7", lastmod: insight.publicationDate ?? STATIC_LASTMOD })),
        ];
        const urls = entries.map(
          (e) =>
            `  <url>\n    <loc>${BASE_URL}${e.path}</loc>\n    <lastmod>${e.lastmod}</lastmod>\n    <changefreq>${e.changefreq}</changefreq>\n    <priority>${e.priority}</priority>\n  </url>`,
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
