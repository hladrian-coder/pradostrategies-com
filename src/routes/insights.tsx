import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, PageLayout, CTASection } from "@/components/site-chrome";
import { InsightPreview } from "@/components/insight-preview";
import { insights, isPublished } from "@/content/insights";
import { site } from "@/content/site";
import { breadcrumbJsonLd, itemListJsonLd, pageHead } from "@/lib/seo";
export const Route = createFileRoute("/insights")({head: () => {
  const published = insights.filter(isPublished);
  return pageHead("Insights & Perspectives | Prado Strategies", "Editorial concepts exploring aviation, maritime infrastructure, commercial connectivity and digital assets in Cuba's evolving landscape.", "/insights", [
    {
      "@context": "https://schema.org", "@type": "CollectionPage", name: "Insights & Perspectives | Prado Strategies", url: `${site.origin}/insights`,
      ...(published.length > 0 ? { mainEntity: itemListJsonLd(published.map((i) => ({ name: i.title, url: `${site.origin}/insights/${i.slug}` }))) } : {}),
    },
    breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Insights", path: "/insights" }]),
  ]);
}, component: InsightsPage});
function InsightsPage() {
  const published = insights.filter(isPublished);
  const concepts = insights.filter((insight) => !isPublished(insight));
  return <PageLayout><PageHeader eyebrow="Insights" title="Insights & Perspectives" intro="Exploring the industries, infrastructure and commercial themes that may shape Cuba's future economy." />{published.length > 0 && <section className="border-b border-border"><div className="site-container py-12 md:py-16"><h2 className="font-serif text-[30px]">Published Perspectives</h2><div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">{published.map((insight) => <InsightPreview key={insight.slug} insight={insight} />)}</div></div></section>}<section className="border-b border-border"><div className="site-container py-12 md:py-16"><h2 className="font-serif text-[30px]">Editorial Concepts</h2><p className="mt-5 text-[17px] text-muted-foreground">These are planned editorial topics, not published articles or research.</p><div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">{concepts.map((insight) => <InsightPreview key={insight.slug} insight={insight} />)}</div></div></section><CTASection /></PageLayout>;
}
