import { createFileRoute, Link } from "@tanstack/react-router";
import heroPrado from "@/assets/paseo-prado-dusk.jpg.asset.json";
import logo from "@/assets/prado-architectural-logo.png.asset.json";
import { PageLayout, SectionHeader, CTASection, SOCIALS } from "@/components/site-chrome";
import { Button } from "@/components/ui/button";
import { AssetGrid } from "@/components/portfolio-content";
import { InsightPreview } from "@/components/insight-preview";
import { categories, featuredAssets } from "@/content/portfolio";
import { insights } from "@/content/insights";
import { site, principles } from "@/content/site";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => pageHead("Prado Strategies | Strategic Digital Assets for Cuba's Next Economy", site.description, "/", [
    {
      "@context": "https://schema.org", "@type": "Organization", name: site.name,
      url: site.origin, logo: `${site.origin}${logo.url}`, description: site.description,
      email: site.email, sameAs: SOCIALS.map(([,url]) => url),
      address: {"@type": "PostalAddress", addressLocality: "Miami", addressRegion: "FL", addressCountry: "US"},
    },
    {
      "@context": "https://schema.org", "@type": "WebSite", name: site.name,
      url: site.origin, description: site.description,
    },
  ]),
  component: HomePage,
});
const focusDescriptions: Record<string,string> = {
  aviation: "Digital assets positioned around aviation, airport-related services, executive travel, connectivity and potential infrastructure development.",
  maritime: "Digital assets associated with marinas, yacht services, maritime infrastructure and coastal destinations.",
  "experiences-travel": "Digital assets associated with specialized travel, destination experiences and premium tourism concepts.",
  intelligence: "Digital assets with potential applications in research, analytics, business intelligence and market insights.",
};
function Hero() {
  return <section className="relative isolate overflow-hidden border-b border-border">
    <img src={heroPrado.url} alt="Paseo del Prado promenade in Havana at dusk, glowing wrought-iron lamps reflecting on the wet marble pavement under a canopy of mature trees" className="absolute inset-0 w-full h-full object-cover brightness-[1.12] contrast-[1.03]" fetchPriority="high" />
    <div className="absolute inset-0 hero-overlay" />
    <div className="absolute inset-0 hero-scrim md:hidden" />
    <div className="relative site-container pt-20 md:pt-28 pb-16 md:pb-24">
      <p className="font-mono text-[11px] uppercase text-hero-foreground">Prado Strategies · Digital Asset Holding &amp; Advisory</p>
      <h1 className="mt-8 font-serif text-[42px] sm:text-[56px] md:text-[76px] leading-[1.05] max-w-[18ch] text-hero-foreground">Strategic Digital Assets for Cuba's Next Economy.</h1>
      <p className="mt-8 measure text-[19px] leading-relaxed text-hero-muted">{site.description}</p>
      <p className="mt-5 measure text-[17px] text-hero-muted">Focused on aviation, maritime infrastructure, premium experiences and business intelligence.</p>
      <div className="mt-9 flex flex-wrap gap-5 items-center"><Button asChild size="lg" className="bg-brass text-foreground hover:bg-brass/90"><Link to="/portfolio">Explore the Portfolio</Link></Button><Button asChild variant="link" className="text-hero-foreground"><Link to="/investment-thesis">Investment Thesis →</Link></Button></div>
    </div>
  </section>;
}
function HomePage() {
  return <PageLayout>
    <Hero />
    <section className="border-b border-border"><div className="site-container py-16 md:py-24"><SectionHeader title="Where We Focus" intro="Our portfolio focuses on strategically selected digital assets associated with sectors that may play an important role in Cuba's future commercial landscape." /><div className="mt-10 grid sm:grid-cols-2 gap-x-12 gap-y-10">{categories.filter((category) => category.id !== "corporate-brand").map((category) => <article key={category.id} className="border-t border-border pt-6"><h3 className="font-serif text-[28px]">{category.title}</h3><p className="mt-4 text-[17px] text-muted-foreground">{focusDescriptions[category.id]}</p><Link to={category.path} className="mt-5 inline-block text-[14px] text-accent underline underline-offset-4">Explore {category.title} →</Link></article>)}</div></div></section>
    <section className="border-b border-border bg-background-alt"><div className="site-container py-16 md:py-24"><SectionHeader title="Selected Digital Assets" intro="A curated selection of digital assets from the Prado Strategies portfolio." /><AssetGrid items={featuredAssets} /><Button asChild size="lg" className="mt-10"><Link to="/portfolio">Explore the Portfolio</Link></Button></div></section>
    <section className="border-b border-border"><div className="site-container py-16 md:py-24"><SectionHeader title="Anticipating Where Opportunity May Emerge." eyebrow="Investment Philosophy" /><div className="mt-6 measure text-[18px] text-muted-foreground space-y-5"><p>Prado Strategies takes a long-term approach to digital asset acquisition, focusing on sectors, locations and commercial categories that may become increasingly relevant as Cuba's economic landscape evolves.</p><p>Our strategy is guided by sector relevance, commercial utility, geographic positioning and long-term perspective.</p></div><div className="mt-10 grid md:grid-cols-3 gap-8">{principles.map((principle) => <article key={principle.title} className="border-t border-border pt-6"><h3 className="font-serif text-[26px]">{principle.title}</h3><p className="mt-4 text-[17px] text-muted-foreground">{principle.body}</p></article>)}</div><Link to="/investment-thesis" className="mt-8 inline-block text-accent underline underline-offset-4">Investment Thesis →</Link></div></section>
    <section className="border-b border-border bg-background-alt"><div className="site-container py-16 md:py-24"><SectionHeader title="The Portfolio" intro="Prado Strategies maintains a focused portfolio of digital assets organized around selected commercial sectors." /><ul className="mt-8 grid sm:grid-cols-2 gap-x-12">{categories.map((category) => <li key={category.id} className="border-t border-border py-4"><Link to={category.path} className="font-serif text-[26px] hover:text-accent">{category.title} →</Link></li>)}</ul><Button asChild className="mt-8" size="lg"><Link to="/portfolio">View Portfolio</Link></Button></div></section>
    <section className="border-b border-border"><div className="site-container py-16 md:py-24"><SectionHeader title="Insights & Perspectives" intro="Exploring the industries, infrastructure and commercial themes that may shape Cuba's future economy." /><div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">{insights.map((insight) => <InsightPreview key={insight.slug} insight={insight} />)}</div><Button asChild variant="outline" className="mt-10" size="lg"><Link to="/insights">Explore Insights</Link></Button></div></section>
    <section className="border-b border-border bg-background-alt"><div className="site-container py-16 md:py-24"><SectionHeader title="A Focused Approach to Strategic Digital Assets." eyebrow="About Prado Strategies" /><div className="mt-6 measure text-[18px] text-muted-foreground space-y-5"><p>Prado Strategies is a privately held digital asset portfolio focused on strategically selected domains connected to Cuba's evolving commercial landscape.</p><p>Our approach combines sector-oriented portfolio selection, long-term positioning and an interest in the industries and infrastructure that may influence future commercial opportunities.</p><p>We believe digital assets can serve as strategic foundations for emerging businesses, brands and commercial initiatives.</p></div><Button asChild className="mt-8" variant="outline" size="lg"><Link to="/about">About Prado Strategies</Link></Button></div></section>
    <CTASection />
  </PageLayout>;
}
