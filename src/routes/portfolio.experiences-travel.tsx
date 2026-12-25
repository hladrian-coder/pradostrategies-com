import { createFileRoute } from "@tanstack/react-router";
import { PortfolioCategoryPage } from "@/components/portfolio-content";
import { getCategory, assetsInCategory } from "@/content/portfolio";
import { pageHead, itemListJsonLd, breadcrumbJsonLd } from "@/lib/seo";
export const Route = createFileRoute("/portfolio/experiences-travel")({
  head: () => pageHead("Experiences & Travel Portfolio | Prado Strategies", getCategory("experiences-travel").intro, "/portfolio/experiences-travel", [
    itemListJsonLd(assetsInCategory("experiences-travel").map((a) => ({ name: a.domain, url: `https://${a.domain}` }))),
    breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Portfolio", path: "/portfolio" }, { name: "Experiences & Travel", path: "/portfolio/experiences-travel" }]),
  ]),
  component: CategoryPage,
});
function CategoryPage() { return <PortfolioCategoryPage categoryId="experiences-travel" />; }
