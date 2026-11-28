import { createFileRoute } from "@tanstack/react-router";
import { PortfolioCategoryPage } from "@/components/portfolio-content";
import { pageHead } from "@/lib/seo";
export const Route = createFileRoute("/portfolio/private-aviation")({
  head: () => pageHead("Private Aviation Digital Assets | Prado Strategies", "Digital assets positioned around private aviation, executive travel and aviation-related service concepts.", "/portfolio/private-aviation"),
  component: CategoryPage,
});
function CategoryPage() {
  return (
    <PortfolioCategoryPage
      categoryId="aviation"
      title="Private Aviation"
      intro="Digital assets positioned around private aviation, executive travel and aviation-related service concepts."
      domains={["havanaprivateterminal.com", "havanajetcenter.com", "cubajetcenter.com", "havanaprivatejet.com", "cubaprivatejet.com"]}
    />
  );
}
