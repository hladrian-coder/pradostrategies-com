import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, PageLayout } from "@/components/site-chrome";
import { ContactForm } from "@/components/contact-form";
import { site, strategicInquiry } from "@/content/site";
import { pageHead, breadcrumbJsonLd } from "@/lib/seo";
export const Route = createFileRoute("/contact")({head: () => pageHead("Strategic Inquiries | Prado Strategies", strategicInquiry, "/contact", [
  { "@context": "https://schema.org", "@type": "ContactPage", name: "Strategic Inquiries | Prado Strategies", url: `${site.origin}/contact` },
  breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }]),
]), component: ContactPage});
function ContactPage() { return <PageLayout><PageHeader eyebrow="Contact" title="Strategic Inquiries" intro={strategicInquiry} /><section className="border-b border-border"><div className="site-container py-12 md:py-16 grid md:grid-cols-[0.8fr_1.2fr] gap-12 md:gap-16"><div className="min-w-0"><h2 className="font-serif text-[30px]">Contact Prado Strategies</h2><a href={`mailto:${site.email}`} className="mt-5 inline-block text-accent text-[16px] [overflow-wrap:anywhere] underline underline-offset-4">{site.email}</a><p className="mt-5 text-[17px] text-muted-foreground">Miami, Florida</p></div><ContactForm /></div></section></PageLayout>; }
