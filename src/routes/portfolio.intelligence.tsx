import { createFileRoute } from "@tanstack/react-router";
import { PortfolioCategoryPage } from "@/components/portfolio-content";
import { getCategory } from "@/content/portfolio";
import { pageHead } from "@/lib/seo";
export const Route = createFileRoute("/portfolio/intelligence")({
  head: () => pageHead("Intelligence Portfolio | Prado Strategies", getCategory("intelligence").intro, "/portfolio/intelligence"),
  component: CategoryPage,
});
function CategoryPage() { return <PortfolioCategoryPage categoryId="intelligence" />; }
