import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, PageLayout, SectionHeader, CTASection } from "@/components/site-chrome";
import { site } from "@/content/site";
import { pageHead, breadcrumbJsonLd } from "@/lib/seo";
export const Route = createFileRoute("/about")({head: () => pageHead("About Prado Strategies", "A privately held digital asset holding company focused on sector relevance, commercial utility and long-term positioning around Cuba.", "/about", [
  { "@context": "https://schema.org", "@type": "AboutPage", name: "About Prado Strategies", url: `${site.origin}/about`, about: { "@type": "Organization", name: site.name } },
  breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "About", path: "/about" }]),
]), component: AboutPage});
const investmentPrinciples = [
  {title:"Strategic Selection", body:"Select digital assets for identifiable commercial applications and clear positioning."},
  {title:"Sector Focus", body:"Focus on aviation, maritime, experiences and business intelligence rather than indiscriminate accumulation."},
  {title:"Long-Term Perspective", body:"Evaluate relevance over a long-term horizon without assuming specific economic or political outcomes."},
  {title:"Commercial Utility", body:"Consider how a digital identity could support an emerging business, brand or commercial initiative."},
  {title:"Selective Partnerships", body:"Discuss acquisitions, licensing and partnerships where objectives align."},
];
function AboutPage() { return <PageLayout><PageHeader eyebrow="About Prado Strategies" title="Built on First-Hand Knowledge of Cuba." /><section className="border-b border-border"><div className="site-container py-12 md:py-16"><div className="measure space-y-6 text-[18px] text-muted-foreground"><p>Prado Strategies is a privately held, Miami-based company that owns a focused portfolio of Cuba-related domains and offers practical Cuba advisory.</p><p>Behind it is years of first-hand experience in Cuba: how the country works, how its destinations differ, and where plans meet reality.</p><p>That perspective guides every name we hold and every conversation we have. Ownership details are shared directly with qualified parties during serious discussions.</p></div></div></section><section className="border-b border-border bg-background-alt"><div className="site-container py-12 md:py-16"><SectionHeader title="Investment Principles" /><div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">{investmentPrinciples.map((principle) => <article key={principle.title} className="border-t border-border pt-6"><h3 className="font-serif text-[26px]">{principle.title}</h3><p className="mt-4 text-[17px] text-muted-foreground">{principle.body}</p></article>)}</div></div></section><CTASection /></PageLayout>; }
