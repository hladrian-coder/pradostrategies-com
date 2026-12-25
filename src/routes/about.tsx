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
function AboutPage() { return <PageLayout><PageHeader eyebrow="About Prado Strategies" title="A Focused Approach to Strategic Digital Assets." /><section className="border-b border-border"><div className="site-container py-12 md:py-16"><div className="measure space-y-6 text-[18px] text-muted-foreground"><p>Prado Strategies is a privately held digital asset holding company focused on strategically selected domains connected to Cuba's evolving commercial landscape.</p><p>Our portfolio reflects an interest in sectors where geographic positioning, infrastructure, commercial activity and digital identity may intersect.</p><p>We approach digital asset acquisition with a long-term perspective, focusing on sector relevance, commercial utility and potential strategic applications.</p><p>Prado Strategies maintains a focused portfolio and welcomes selective discussions regarding acquisitions, licensing and strategic partnerships.</p></div></div></section><section className="border-b border-border bg-background-alt"><div className="site-container py-12 md:py-16"><SectionHeader title="Investment Principles" /><div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">{investmentPrinciples.map((principle) => <article key={principle.title} className="border-t border-border pt-6"><h3 className="font-serif text-[26px]">{principle.title}</h3><p className="mt-4 text-[17px] text-muted-foreground">{principle.body}</p></article>)}</div></div></section><CTASection /></PageLayout>; }
