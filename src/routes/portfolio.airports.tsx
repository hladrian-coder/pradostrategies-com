import { createFileRoute } from "@tanstack/react-router";
import { SiteNav, SiteFooter, PageHeader } from "@/components/site-chrome";

const TITLE = "Havana Airport Domain Names | Prado Strategies";
const DESC =
  "havanainternationalairport.com and related airport-gateway domain names — the highest-intent search targets for arrival infrastructure in a normalized Cuba travel market.";

export const Route = createFileRoute("/portfolio/airports")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "https://pradostrategies.com/portfolio/airports" },
    ],
    links: [{ rel: "canonical", href: "https://pradostrategies.com/portfolio/airports" }],
  }),
  component: AirportsPage,
});

function AirportsPage() {
  return (
    <div className="min-h-screen bg-[color:var(--background)] text-[color:var(--foreground)]">
      <SiteNav />
      <main>
        <PageHeader eyebrow="Portfolio · Category" title="Airports & Gateways" />
        <section className="border-b border-[color:var(--border)]">
          <div className="mx-auto max-w-[1240px] px-6 md:px-10 py-20 md:py-28 measure">
            <p className="text-[19px] text-[color:var(--muted-foreground)] leading-[1.7]">
              The primary international entry points and VIP-terminal services are the
              highest-intent search targets in any normalized travel market — the names travelers,
              transfer operators, and media reach for first.
            </p>
            <div className="mt-10 pt-8 border-t border-[color:var(--border)]">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[color:var(--muted-foreground)]">
                Representative Asset
              </p>
              <p className="mt-2 font-mono text-[16px] text-[color:var(--accent)] break-all">
                havanainternationalairport.com
              </p>
            </div>
            <p className="mt-10 text-[18px] text-[color:var(--muted-foreground)] leading-[1.7]">
              When a market opens, the first search anyone runs is for the airport itself — flight
              status, arrivals, ground transport, VIP services. A category-defining airport domain
              becomes the default destination for that traffic before any single airline or operator
              can out-rank it, because it doesn't compete with content, it <em>is</em> the address.
            </p>
            <p className="mt-8 text-[18px] text-[color:var(--muted-foreground)] leading-[1.7]">
              Additional gateway and terminal-services domains in this category are shared under
              inquiry.
            </p>
            <div className="mt-12 flex flex-wrap items-center gap-6">
              <a
                href="/#inquire"
                className="inline-flex items-center bg-[color:var(--accent)] text-[color:var(--accent-foreground)] px-8 py-3.5 font-mono text-[11px] uppercase tracking-[0.18em] hover:opacity-90 transition-opacity"
              >
                Inquire about this category →
              </a>
              <a
                href="/portfolio"
                className="font-body text-[15px] border-b border-[color:var(--foreground)] hover:text-[color:var(--accent)] hover:border-[color:var(--accent)] transition-colors"
              >
                ← Back to the portfolio
              </a>
            </div>
            <p className="mt-12 text-[13px] text-[color:var(--muted-foreground)]">
              See also:
              <a href="/portfolio/private-aviation" className="border-b border-[color:var(--border)] hover:text-[color:var(--accent)] hover:border-[color:var(--accent)] transition-colors">Private Aviation</a>
              <span aria-hidden="true"> · </span>
              <a href="/portfolio/maritime" className="border-b border-[color:var(--border)] hover:text-[color:var(--accent)] hover:border-[color:var(--accent)] transition-colors">Maritime &amp; Coastal</a>
              <span aria-hidden="true"> · </span>
              <a href="/approach" className="border-b border-[color:var(--border)] hover:text-[color:var(--accent)] hover:border-[color:var(--accent)] transition-colors">How it works</a>
            </p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
