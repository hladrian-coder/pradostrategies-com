import { createFileRoute } from "@tanstack/react-router";
import { SiteNav, SiteFooter, PageHeader } from "@/components/site-chrome";

const TITLE = "Cuba Private Aviation Domain Names | Prado Strategies";
const DESC =
  "FBO, executive aviation, and flight-support domain names built on global private-jet naming conventions — infrastructure assets for the sector that moves first when a market reopens.";

export const Route = createFileRoute("/portfolio/private-aviation")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "https://pradostrategies.com/portfolio/private-aviation" },
    ],
    links: [
      { rel: "canonical", href: "https://pradostrategies.com/portfolio/private-aviation" },
    ],
  }),
  component: PrivateAviationPage,
});

function PrivateAviationPage() {
  return (
    <div className="min-h-screen bg-[color:var(--background)] text-[color:var(--foreground)]">
      <SiteNav />
      <main>
        <PageHeader eyebrow="Portfolio · Category" title="Private Aviation" />
        <section className="border-b border-[color:var(--border)]">
          <div className="mx-auto max-w-[1240px] px-6 md:px-10 py-20 md:py-28 measure">
            <p className="text-[19px] text-[color:var(--muted-foreground)] leading-[1.7]">
              Executive aviation, FBO, and flight-support domains built on the naming conventions of
              the global private-jet industry — the sector that moves first when borders soften, and
              the names a future operator would rather own outright than compete against.
            </p>
            <p className="mt-8 text-[18px] text-[color:var(--muted-foreground)] leading-[1.7]">
              Private capital and charter operators typically enter a newly-open market months
              before commercial carriers scale service. The domains in this category are positioned
              for that window — flight support, private terminal services, and charter-adjacent
              naming.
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
