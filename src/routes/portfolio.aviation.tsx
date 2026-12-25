import { createFileRoute } from "@tanstack/react-router";
import { PortfolioCategoryPage } from "@/components/portfolio-content";
import { getCategory, assetsInCategory } from "@/content/portfolio";
import { pageHead, itemListJsonLd, breadcrumbJsonLd } from "@/lib/seo";
export const Route = createFileRoute("/portfolio/aviation")({
  head: () => pageHead("Aviation & Gateways Portfolio | Prado Strategies", getCategory("aviation").intro, "/portfolio/aviation", [
    itemListJsonLd(assetsInCategory("aviation").map((a) => ({ name: a.domain, url: `https://${a.domain}` }))),
    breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Portfolio", path: "/portfolio" }, { name: "Aviation & Gateways", path: "/portfolio/aviation" }]),
  ]),
  component: CategoryPage,
});
function CategoryPage() { return <PortfolioCategoryPage categoryId="aviation" />; }
