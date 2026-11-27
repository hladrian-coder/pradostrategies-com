import { createFileRoute } from "@tanstack/react-router";
import { PortfolioCategoryPage } from "@/components/portfolio-content";
import { getCategory } from "@/content/portfolio";
import { pageHead } from "@/lib/seo";
export const Route = createFileRoute("/portfolio/corporate-brand")({
  head: () => pageHead("Corporate & Brand Assets Portfolio | Prado Strategies", getCategory("corporate-brand").intro, "/portfolio/corporate-brand"),
  component: CategoryPage,
});
function CategoryPage() { return <PortfolioCategoryPage categoryId="corporate-brand" />; }
