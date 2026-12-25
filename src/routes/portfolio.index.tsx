import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, PageLayout, SectionHeader, CTASection } from "@/components/site-chrome";
import { AssetGrid, CategoryNavigation, PortfolioDisclaimer } from "@/components/portfolio-content";
import { categories, assetsInCategory } from "@/content/portfolio";
import { site } from "@/content/site";
import { pageHead, breadcrumbJsonLd } from "@/lib/seo";
export const Route = createFileRoute("/portfolio/")({
  head: () => pageHead("Portfolio | Prado Strategies", "Explore Prado Strategies' focused portfolio of digital assets across aviation, maritime, experiences, intelligence and corporate brands.", "/portfolio", [
    {
      "@context": "https://schema.org", "@type": "CollectionPage", name: "Portfolio | Prado Strategies",
      url: `${site.origin}/portfolio`,
      mainEntity: {
        "@type": "ItemList",
        itemListElement: categories.map((category, index) => ({
          "@type": "ListItem", position: index + 1, name: category.title, url: `${site.origin}${category.path}`,
        })),
      },
    },
    breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Portfolio", path: "/portfolio" }]),
  ]),
  component: PortfolioPage,
});
function PortfolioPage() {
  return <PageLayout><PageHeader eyebrow="The Portfolio" title="Strategic Digital Assets" intro="Prado Strategies maintains a focused portfolio of digital assets organized around selected commercial sectors." /><CategoryNavigation /><PortfolioDisclaimer />{categories.map((category,index) => <section key={category.id} className={`border-b border-border ${index % 2 ? "bg-background-alt" : "bg-background"}`}><div className="site-container py-12 md:py-16"><SectionHeader title={category.title} intro={category.intro} /><AssetGrid items={assetsInCategory(category.id)} /></div></section>)}<CTASection /></PageLayout>;
}
