import { createFileRoute } from "@tanstack/react-router";
import { PortfolioCategoryPage } from "@/components/portfolio-content";
import { getCategory } from "@/content/portfolio";
import { pageHead } from "@/lib/seo";
export const Route = createFileRoute("/portfolio/experiences-travel")({
  head: () => pageHead("Experiences & Travel Portfolio | Prado Strategies", getCategory("experiences-travel").intro, "/portfolio/experiences-travel"),
  component: CategoryPage,
});
function CategoryPage() { return <PortfolioCategoryPage categoryId="experiences-travel" />; }
