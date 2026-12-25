import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, PageLayout, CTASection } from "@/components/site-chrome";
import { site } from "@/content/site";
import { breadcrumbJsonLd, pageHead } from "@/lib/seo";
export const Route = createFileRoute("/investment-thesis")({
  head: () => pageHead("Investment Thesis | Prado Strategies", "A sector-focused, long-term approach to digital asset selection, geographic positioning and commercial utility in Cuba's evolving landscape.", "/investment-thesis", [
    {
      "@context": "https://schema.org", "@type": "Article",
      headline: "Investment Thesis | Prado Strategies",
      description: "A sector-focused, long-term approach to digital asset selection, geographic positioning and commercial utility in Cuba's evolving landscape.",
      url: `${site.origin}/investment-thesis`,
      author: { "@type": "Organization", name: site.name },
      publisher: { "@type": "Organization", name: site.name },
    },
    breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Investment Thesis", path: "/investment-thesis" }]),
  ]),
  component: ThesisPage,
});
const sections = [
  { title: "Geographic Positioning", body: "Location-oriented digital assets connect a digital identity with a specific place. We consider geographic clarity, destination relevance and possible commercial applications when selecting names. Geographic positioning does not establish ownership of, or affiliation with, a location or its infrastructure." },
  { title: "Aviation & Connectivity", body: "Aviation-related commercial services, executive travel, connectivity and airport-adjacent services provide identifiable categories for digital positioning. Our assets reflect those naming categories and potential applications; they do not represent existing airport operators or imply authorization to provide aviation services." },
  { title: "Maritime & Coastal Infrastructure", body: "Marinas, yacht services, provisioning and coastal commercial services are distinct maritime categories. We consider names that could support digital identities for those applications, without assuming that particular infrastructure projects or services will develop." },
  { title: "Experiences & Travel", body: "Specialized experiences, destination services and niche travel concepts can benefit from clear digital identities. Our selection considers destination specificity and commercial relevance. Prado Strategies holds digital assets and does not operate travel or tourism services." },
  { title: "Business Intelligence", body: "Research, data, analytics and business information services can help businesses evaluate evolving markets. We consider digital assets with potential applications in those fields. The portfolio does not imply that research services or published reports currently exist." },
  { title: "Long-Term Digital Asset Strategy", body: "We evaluate assets through sector relevance, commercial utility, geographic positioning and a long-term perspective. Our approach includes selective acquisition and holding, with discussions concerning acquisitions, licensing and strategic partnerships where objectives align. This is a digital asset holding strategy, not an investment fund or a prediction of economic or political outcomes." },
];
function ThesisPage() {
  return <PageLayout><PageHeader eyebrow="Investment Thesis" title="Positioning Digital Assets Around Emerging Commercial Opportunities." /><section className="border-b border-border"><div className="site-container py-12 md:py-16"><div className="measure space-y-6 text-[18px] text-muted-foreground"><p>Prado Strategies takes a sector-focused approach to acquiring and holding digital assets associated with Cuba's evolving commercial landscape.</p><p>Our investment thesis considers the potential relevance of selected industries, geographic positioning, digital identity and commercial utility over a long-term horizon.</p><p>We recognize that future commercial development remains uncertain. Our portfolio reflects a strategic positioning approach rather than a prediction of specific economic or political outcomes.</p></div><div className="mt-12 grid md:grid-cols-2 gap-x-12 gap-y-10">{sections.map((section) => <section key={section.title} className="border-t border-border pt-6"><h2 className="font-serif text-[30px] leading-tight">{section.title}</h2><p className="mt-5 text-[17px] text-muted-foreground leading-relaxed">{section.body}</p></section>)}</div></div></section><CTASection /></PageLayout>;
}
