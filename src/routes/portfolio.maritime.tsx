import { createFileRoute } from "@tanstack/react-router";
import { PortfolioCategoryPage } from "@/components/portfolio-content";
import { getCategory, assetsInCategory } from "@/content/portfolio";
import { pageHead, itemListJsonLd, breadcrumbJsonLd } from "@/lib/seo";
export const Route = createFileRoute("/portfolio/maritime")({
  head: () => pageHead("Maritime Portfolio | Prado Strategies", getCategory("maritime").intro, "/portfolio/maritime", [
    itemListJsonLd(assetsInCategory("maritime").map((a) => ({ name: a.domain, url: `https://${a.domain}` }))),
    breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Portfolio", path: "/portfolio" }, { name: "Maritime", path: "/portfolio/maritime" }]),
  ]),
  component: CategoryPage,
});
function CategoryPage() { return <PortfolioCategoryPage categoryId="maritime" />; }
