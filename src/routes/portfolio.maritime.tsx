import { createFileRoute } from "@tanstack/react-router";
import { SiteNav, SiteFooter, PageHeader } from "@/components/site-chrome";

const TITLE = "Cuba Maritime & Marina Domain Names | Prado Strategies";
const DESC =
  "Marina and coastal infrastructure domain names across Cuba's most strategically positioned harbors and dive coasts — assets foreign capital pursues early in any transition.";

export const Route = createFileRoute("/portfolio/maritime")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "https://pradostrategies.com/portfolio/maritime" },
    ],
    links: [{ rel: "canonical", href: "https://pradostrategies.com/portfolio/maritime" }],
  }),
  component: MaritimePage,
});

function MaritimePage() {
  return (
    <div className="min-h-screen bg-[color:var(--background)] text-[color:var(--foreground)]">
      <SiteNav />
      <main>
        <PageHeader eyebrow="Portfolio · Category" title="Maritime & Coastal" />
        <section className="border-b border-[color:var(--border)]">
          <div className="mx-auto max-w-[1240px] px-6 md:px-10 py-20 md:py-28 measure">
            <p className="text-[19px] text-[color:var(--muted-foreground)] leading-[1.7]">
              Marina and coastal infrastructure domains in Cuba's most strategically positioned
              harbors and dive coasts — a sector foreign capital typically pursues early in any
              transition, ahead of broader tourism buildout.
            </p>
            <p className="mt-8 text-[18px] text-[color:var(--muted-foreground)] leading-[1.7]">
              Yacht and marina infrastructure tends to attract private investment before hospitality
              chains commit, since the capital outlay is smaller and the regulatory path is often
              clearer than for large-scale resort development.
            </p>
            <div className="mt-10 pt-8 border-t border-[color:var(--border)]">
              <p className="font-mono text-[14px] text-[color:var(--accent)]">
                Portfolio assets in this category are shared under inquiry.
              </p>
            </div>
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
              <a href="/portfolio/airports" className="border-b border-[color:var(--border)] hover:text-[color:var(--accent)] hover:border-[color:var(--accent)] transition-colors">Airports &amp; Gateways</a>
              <span aria-hidden="true"> · </span>
              <a href="/portfolio/private-aviation" className="border-b border-[color:var(--border)] hover:text-[color:var(--accent)] hover:border-[color:var(--accent)] transition-colors">Private Aviation</a>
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
