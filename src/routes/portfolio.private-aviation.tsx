import { createFileRoute } from "@tanstack/react-router";
import { PortfolioCategoryPage } from "@/components/portfolio-content";
import { pageHead, itemListJsonLd, breadcrumbJsonLd } from "@/lib/seo";

const DOMAINS = ["havanaprivateterminal.com", "havanajetcenter.com", "cubajetcenter.com", "havanaprivatejet.com", "cubaprivatejet.com"];

export const Route = createFileRoute("/portfolio/private-aviation")({
  head: () => pageHead("Private Aviation Digital Assets | Prado Strategies", "Digital assets positioned around private aviation, executive travel and aviation-related service concepts.", "/portfolio/private-aviation", [
    itemListJsonLd(DOMAINS.map((domain) => ({ name: domain, url: `https://${domain}` }))),
    breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Portfolio", path: "/portfolio" }, { name: "Private Aviation", path: "/portfolio/private-aviation" }]),
  ]),
  component: CategoryPage,
});
function CategoryPage() {
  return (
    <PortfolioCategoryPage
      categoryId="aviation"
      title="Private Aviation"
      intro="Digital assets positioned around private aviation, executive travel and aviation-related service concepts."
      domains={DOMAINS}
    />
  );
}
