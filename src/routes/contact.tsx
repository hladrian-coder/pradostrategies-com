import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader, PageLayout, SectionHeader } from "@/components/site-chrome";
import { ContactForm } from "@/components/contact-form";
import { site, strategicInquiry } from "@/content/site";
import { pageHead, breadcrumbJsonLd } from "@/lib/seo";
export const Route = createFileRoute("/contact")({head: () => pageHead("Strategic Inquiries | Prado Strategies", strategicInquiry, "/contact", [
  { "@context": "https://schema.org", "@type": "ContactPage", name: "Strategic Inquiries | Prado Strategies", url: `${site.origin}/contact` },
  breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }]),
]), component: ContactPage});
const engagementPaths = [
  { title: "Domain Acquisition", body: "Acquire ownership of a held digital asset aligned with your objectives.", label: "Domain acquisition process →", href: "/services/domain-acquisition" },
  { title: "Digital Asset Licensing", body: "License defined usage rights to a strategic digital asset.", label: "Digital asset licensing →", href: "/services/digital-asset-licensing" },
  { title: "Strategic Partnerships", body: "Combine held assets with shared commercial objectives.", label: "Strategic partnerships →", href: "/services/strategic-partnerships" },
];
function ContactPage() { return <PageLayout><PageHeader eyebrow="Contact" title="Strategic Inquiries" intro={strategicInquiry} /><section className="border-b border-border"><div className="site-container py-12 md:py-16 grid md:grid-cols-[0.8fr_1.2fr] gap-12 md:gap-16"><div className="min-w-0"><h2 className="font-serif text-[30px]">Contact Prado Strategies</h2><a href={`mailto:${site.email}`} className="mt-5 inline-block text-accent text-[16px] [overflow-wrap:anywhere] underline underline-offset-4">{site.email}</a><p className="mt-5 text-[17px] text-muted-foreground">Miami, Florida</p></div><ContactForm /></div></section><section className="border-b border-border bg-background-alt"><div className="site-container py-12 md:py-16"><SectionHeader title="Work With Us" intro="Four ways to work with Prado Strategies." /><div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">{engagementPaths.map((path) => <article key={path.title} className="border-t border-border pt-6"><h3 className="font-serif text-[26px]">{path.title}</h3><p className="mt-4 text-[17px] text-muted-foreground">{path.body}</p><a className="mt-5 inline-block text-[14px] text-accent underline underline-offset-4" href={path.href}>{path.label}</a></article>)}<article className="border-t border-border pt-6"><h3 className="font-serif text-[26px]">Cuba Advisory</h3><p className="mt-4 text-[17px] text-muted-foreground">Practical guidance for travel, business and future planning.</p><Link to="/services/cuba-advisory" className="mt-5 inline-block text-[14px] text-accent underline underline-offset-4">Cuba advisory →</Link></article></div></div></section></PageLayout>; }
