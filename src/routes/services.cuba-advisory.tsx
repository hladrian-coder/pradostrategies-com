import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader, PageLayout } from "@/components/site-chrome";
import { site } from "@/content/site";
import { Button } from "@/components/ui/button";
import { pageHead, breadcrumbJsonLd } from "@/lib/seo";
export const Route = createFileRoute("/services/cuba-advisory")({head: () => pageHead("Cuba Advisory | Prado Strategies", "Practical Cuba guidance for travelers, investors and companies, built on first-hand knowledge of the island.", "/services/cuba-advisory", [
  { "@context": "https://schema.org", "@type": "Service", name: "Cuba Advisory", provider: { "@type": "Organization", name: site.name }, areaServed: "Cuba", url: `${site.origin}/services/cuba-advisory`, description: "Practical Cuba guidance for travelers, investors and companies, built on first-hand knowledge of the island." },
  breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Cuba Advisory", path: "/services/cuba-advisory" }]),
]), component: CubaAdvisoryPage});
const areas = [
  { title: "Travel", body: "Know the rules, the documents and the conditions before you go." },
  { title: "Investors & Companies", body: "Understand what is possible today and prepare for what comes next." },
  { title: "Inside Cuba", body: "Learn how things really work, beyond the reports." },
];
function CubaAdvisoryPage() {
  return <PageLayout>
    <PageHeader eyebrow="Advisory" title="Cuba Advisory" intro="Clear, practical guidance built on first-hand knowledge of the island." />
    <section className="border-b border-border"><div className="site-container py-12 md:py-16"><div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">{areas.map((area) => <article key={area.title} className="border-t border-border pt-6"><h3 className="font-serif text-[26px]">{area.title}</h3><p className="mt-4 text-[17px] text-muted-foreground">{area.body}</p></article>)}</div>
      <Button asChild className="mt-10" size="lg"><Link to="/contact">Request a Consultation</Link></Button>
      <p className="mt-6 text-sm text-muted-foreground max-w-[60ch]">General information only, not legal, tax or investment advice. Travel bookings are handled by authorized providers.</p>
    </div></section>
  </PageLayout>;
}
