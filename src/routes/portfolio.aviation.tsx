import { createFileRoute } from "@tanstack/react-router";
import { PortfolioCategoryPage } from "@/components/portfolio-content";
import { getCategory } from "@/content/portfolio";
import { pageHead } from "@/lib/seo";
export const Route = createFileRoute("/portfolio/aviation")({
  head: () => pageHead("Aviation & Gateways Portfolio | Prado Strategies", getCategory("aviation").intro, "/portfolio/aviation"),
  component: CategoryPage,
});
function CategoryPage() { return <PortfolioCategoryPage categoryId="aviation" />; }
