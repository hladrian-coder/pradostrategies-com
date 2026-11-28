import { createFileRoute } from "@tanstack/react-router";
import { PortfolioCategoryPage } from "@/components/portfolio-content";
import { pageHead } from "@/lib/seo";
export const Route = createFileRoute("/portfolio/airports")({
  head: () => pageHead("Airports & Gateways Digital Assets | Prado Strategies", "Digital assets associated with Havana, Varadero and airport-related commercial positioning.", "/portfolio/airports"),
  component: CategoryPage,
});
function CategoryPage() {
  return (
    <PortfolioCategoryPage
      categoryId="aviation"
      title="Airports & Gateways"
      intro="Digital assets associated with Havana, Varadero and airport-related commercial positioning."
      domains={["havanaprivateterminal.com", "varaderointernationalairport.com", "havanainternationalairport.com"]}
    />
  );
}
