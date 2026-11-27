import { createFileRoute } from "@tanstack/react-router";
import { PortfolioCategoryPage } from "@/components/portfolio-content";
import { getCategory } from "@/content/portfolio";
import { pageHead } from "@/lib/seo";
export const Route = createFileRoute("/portfolio/maritime")({
  head: () => pageHead("Maritime Portfolio | Prado Strategies", getCategory("maritime").intro, "/portfolio/maritime"),
  component: CategoryPage,
});
function CategoryPage() { return <PortfolioCategoryPage categoryId="maritime" />; }
