import { createFileRoute } from "@tanstack/react-router";
import { PortfolioCategoryPage } from "@/components/portfolio-content";
import { pageHead, itemListJsonLd, breadcrumbJsonLd } from "@/lib/seo";

const DOMAINS = ["havanaprivateterminal.com", "varaderointernationalairport.com", "havanainternationalairport.com"];

export const Route = createFileRoute("/portfolio/airports")({
  head: () => pageHead("Airports & Gateways Digital Assets | Prado Strategies", "Digital assets associated with Havana, Varadero and airport-related commercial positioning.", "/portfolio/airports", [
    itemListJsonLd(DOMAINS.map((domain) => ({ name: domain, url: `https://${domain}` }))),
    breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Portfolio", path: "/portfolio" }, { name: "Airports & Gateways", path: "/portfolio/airports" }]),
  ]),
  component: CategoryPage,
});
function CategoryPage() {
  return (
    <PortfolioCategoryPage
      categoryId="aviation"
      title="Airports & Gateways"
      intro="Digital assets associated with Havana, Varadero and airport-related commercial positioning."
      domains={DOMAINS}
    />
  );
}
