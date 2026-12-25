import { createFileRoute } from "@tanstack/react-router";
import { PortfolioCategoryPage } from "@/components/portfolio-content";
import { getCategory, assetsInCategory } from "@/content/portfolio";
import { pageHead, itemListJsonLd, breadcrumbJsonLd } from "@/lib/seo";
export const Route = createFileRoute("/portfolio/intelligence")({
  head: () => pageHead("Intelligence Portfolio | Prado Strategies", getCategory("intelligence").intro, "/portfolio/intelligence", [
    itemListJsonLd(assetsInCategory("intelligence").map((a) => ({ name: a.domain, url: `https://${a.domain}` }))),
    breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Portfolio", path: "/portfolio" }, { name: "Intelligence", path: "/portfolio/intelligence" }]),
  ]),
  component: CategoryPage,
});
function CategoryPage() { return <PortfolioCategoryPage categoryId="intelligence" />; }
