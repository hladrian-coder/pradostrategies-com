import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import * as Dialog from "@radix-ui/react-dialog";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/prado-architectural-logo.png.asset.json";
import { categories } from "@/content/portfolio";
import { site } from "@/content/site";

export const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "Portfolio", to: "/portfolio" },
  { label: "Advisory", to: "/services/cuba-advisory" },
  { label: "Investment Thesis", to: "/investment-thesis" },
  { label: "Insights", to: "/insights" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
] as const;
export const SOCIALS: readonly [string, string][] = [
  ["LinkedIn", "https://www.linkedin.com/company/pradostrategies"],
  ["X", "https://x.com/pradostrategies"],
  ["Instagram", "https://www.instagram.com/pradostrategies"],
];
export function SiteNav() {
  const [open, setOpen] = useState(false);
  return <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm">
    <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 bg-background text-accent px-4 py-2">Skip to content</a>
    <nav aria-label="Primary navigation" className="mx-auto max-w-[1240px] px-4 sm:px-6 md:px-10 h-20 md:h-28 flex items-center justify-between gap-4">
      <Link to="/" aria-label="Prado Strategies home" className="min-w-0 shrink"><img src={logo.url} alt="Prado Strategies" className="h-[68px] md:h-[104px] w-auto max-w-full object-contain" /></Link>
      <ul className="hidden lg:flex items-center gap-5 xl:gap-7 shrink-0">
        {NAV_LINKS.map(({label, to}) => <li key={to}><Link to={to} activeOptions={{exact: to === "/"}} activeProps={{"aria-current": "page", className: "text-accent underline underline-offset-4"}} className="font-mono text-[11px] uppercase text-foreground hover:text-accent transition-colors">{label}</Link></li>)}
      </ul>
      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Trigger asChild><Button variant="outline" size="icon" className="lg:hidden shrink-0" aria-label="Open navigation" title="Open navigation"><Menu /></Button></Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[60] bg-overlay" />
          <Dialog.Content aria-describedby={undefined} className="fixed right-0 top-0 bottom-0 z-[70] w-[min(360px,90vw)] bg-background border-l border-border p-6 overflow-y-auto">
            <div className="flex justify-between items-center gap-4"><Dialog.Title className="font-serif text-2xl">Prado Strategies</Dialog.Title><Dialog.Close asChild><Button variant="ghost" size="icon" aria-label="Close navigation" title="Close navigation"><X /></Button></Dialog.Close></div>
            <nav aria-label="Mobile navigation" className="mt-8"><ul className="divide-y divide-border">{NAV_LINKS.map(({label,to}) => <li key={to}><Link to={to} onClick={() => setOpen(false)} activeOptions={{exact: to === "/"}} activeProps={{"aria-current": "page",className:"text-accent"}} className="block py-4 text-xl">{label}</Link></li>)}</ul></nav>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </nav>
  </header>;
}
export function SiteFooter() {
  return <footer className="bg-background">
    <div className="mx-auto max-w-[1240px] px-6 md:px-10 py-14">
      <div className="grid md:grid-cols-[1.1fr_1fr_1fr] gap-10 items-start">
        <div className="min-w-0"><Link to="/"><img src={logo.url} alt="Prado Strategies" className="h-20 w-auto max-w-full object-contain" /></Link><p className="mt-3 font-mono text-[11px] text-muted-foreground">© 2026 Prado Strategies · Miami, Florida</p><ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2">{SOCIALS.map(([label,href]) => <li key={href}><a href={href} target="_blank" rel="me noopener noreferrer" className="font-mono text-[11px] text-muted-foreground hover:text-accent">{label}</a></li>)}</ul></div>
        <nav aria-label="Footer navigation"><ul className="grid gap-2">{NAV_LINKS.map(({label,to}) => <li key={to}><Link to={to} className="font-mono text-[11px] uppercase text-muted-foreground hover:text-accent">{label}</Link></li>)}</ul></nav>
        <nav aria-label="Portfolio categories"><ul className="grid gap-2">{categories.map((category) => <li key={category.id}><Link to={category.path} className="font-mono text-[11px] uppercase text-muted-foreground hover:text-accent">{category.title}</Link></li>)}</ul></nav>
      </div>
      <div aria-label="Legal disclaimer" className="mt-10 pt-6 border-t border-border max-w-[920px] space-y-3 text-[13px] leading-relaxed text-muted-foreground">{site.footerDisclaimer.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
      <nav aria-label="Legal navigation" className="mt-5"><Link to="/terms" className="font-mono text-[11px] uppercase text-muted-foreground hover:text-accent">Terms of Use</Link></nav>
    </div>
  </footer>;
}
export function PageLayout({children}: {children: ReactNode}) {
  return <div className="min-h-screen bg-background text-foreground"><SiteNav /><main id="main-content" tabIndex={-1}>{children}</main><SiteFooter /></div>;
}
export function PageHeader({eyebrow, title, intro}: {eyebrow: string; title: string; intro?: string}) {
  return <section className="border-b border-border bg-background-alt"><div className="site-container py-16 md:py-24"><p className="eyebrow">{eyebrow}</p><h1 className="mt-6 font-serif text-[40px] md:text-[64px] leading-[1.08] max-w-[24ch]">{title}</h1>{intro && <p className="mt-8 measure text-[19px] text-muted-foreground leading-relaxed">{intro}</p>}</div></section>;
}
export function SectionHeader({title, intro, eyebrow}: {title: string; intro?: string; eyebrow?: string}) {
  return <div>{eyebrow && <p className="eyebrow">{eyebrow}</p>}<h2 className="mt-4 font-serif text-[36px] md:text-[52px] leading-[1.1] max-w-[25ch]">{title}</h2>{intro && <p className="mt-6 measure text-[18px] text-muted-foreground leading-relaxed">{intro}</p>}</div>;
}
export function CTASection() {
  return <section className="border-b border-border bg-background-alt"><div className="site-container py-16 md:py-20"><SectionHeader title="Strategic Inquiries" intro="Prado Strategies welcomes inquiries regarding portfolio acquisitions, licensing arrangements, strategic partnerships and discussions involving selected digital assets." /><Button asChild className="mt-8" size="lg"><Link to="/contact">Contact Prado Strategies</Link></Button></div></section>;
}
