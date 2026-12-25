import { createFileRoute } from "@tanstack/react-router";
import { PortfolioCategoryPage } from "@/components/portfolio-content";
import { getCategory, assetsInCategory } from "@/content/portfolio";
import { pageHead, itemListJsonLd, breadcrumbJsonLd } from "@/lib/seo";
export const Route = createFileRoute("/portfolio/corporate-brand")({
  head: () => pageHead("Corporate & Brand Assets Portfolio | Prado Strategies", getCategory("corporate-brand").intro, "/portfolio/corporate-brand", [
    itemListJsonLd(assetsInCategory("corporate-brand").map((a) => ({ name: a.domain, url: `https://${a.domain}` }))),
    breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Portfolio", path: "/portfolio" }, { name: "Corporate & Brand Assets", path: "/portfolio/corporate-brand" }]),
  ]),
  component: CategoryPage,
});
function CategoryPage() { return <PortfolioCategoryPage categoryId="corporate-brand" />; }
