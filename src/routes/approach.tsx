import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader, PageLayout } from "@/components/site-chrome";
import { Button } from "@/components/ui/button";
import { breadcrumbJsonLd, pageHead } from "@/lib/seo";
const steps = [
  {title:"Inquire",body:"Tell us which category or asset interests you and the nature of your interest."},
  {title:"Evaluate",body:"Discuss relevant portfolio details and potential structures, including outright acquisition, long-term license, option or partnership."},
  {title:"Agree on next steps",body:"Any proposed arrangement is subject to mutual agreement, documentation and applicable legal requirements."},
];
export const Route = createFileRoute("/approach")({head: () => pageHead("How It Works | Prado Strategies", "Discuss selected digital assets, acquisitions, long-term licensing and strategic partnerships with Prado Strategies.", "/approach", [
  {
    "@context": "https://schema.org", "@type": "HowTo", name: "How It Works",
    description: "Discuss selected digital assets, acquisitions, long-term licensing and strategic partnerships with Prado Strategies.",
    step: steps.map((step) => ({ "@type": "HowToStep", name: step.title, text: step.body })),
  },
  breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Approach", path: "/approach" }]),
]), component: ApproachPage});
function ApproachPage() { return <PageLayout><PageHeader eyebrow="Approach" title="How it works." intro="Selective discussions regarding acquisitions, licensing and strategic partnerships." /><section className="border-b border-border"><div className="site-container py-12 md:py-16"><ol className="grid md:grid-cols-3 gap-8">{steps.map((step) => <li key={step.title} className="border-t border-border pt-6"><h2 className="font-serif text-[30px]">{step.title}</h2><p className="mt-5 text-[17px] text-muted-foreground">{step.body}</p></li>)}</ol><div className="mt-10 flex flex-wrap items-center gap-6"><Button asChild size="lg"><Link to="/contact">Begin a conversation</Link></Button><Link to="/portfolio" className="text-accent underline underline-offset-4">View the portfolio</Link></div></div></section></PageLayout>; }
