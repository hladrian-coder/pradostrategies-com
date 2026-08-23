import { createFileRoute } from "@tanstack/react-router";
import { SiteNav, SiteFooter, PageHeader } from "@/components/site-chrome";

const TITLE = "Cuba Domain Portfolio — Airports, Aviation & Maritime | Prado Strategies";
const DESC =
  "A curated portfolio of premium Cuba domain names across airports, private aviation, and maritime infrastructure — acquired early, held with intent, available to qualified parties.";

export const Route = createFileRoute("/portfolio/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://pradostrategies.com/portfolio" },
    ],
    links: [{ rel: "canonical", href: "https://pradostrategies.com/portfolio" }],
  }),
  component: PortfolioHub,
});

const cats = [
  {
    title: "Airports & Gateways",
    href: "/portfolio/airports",
    body: "The primary international entry points and VIP-terminal services — the highest-intent search targets in any normalized travel market. The names travelers, transfer operators, and media reach for first.",
    asset: "havanainternationalairport.com",
    flagship: true,
  },
  {
    title: "Private Aviation",
    href: "/portfolio/private-aviation",
    body: "Executive aviation, FBO, and flight-support assets built on the naming conventions of the global private-jet industry — the sector that moves first when borders soften and the names a future operator would rather own than work around.",
    asset: null,
    flagship: false,
  },
  {
    title: "Maritime & Coastal",
    href: "/portfolio/maritime",
    body: "Marina and coastal assets in Cuba's most strategically positioned harbors and dive coasts — scarce names tied to a sector that foreign capital pursues early in any transition.",
    asset: null,
    flagship: false,
  },
];

function PortfolioHub() {
  return (
    <div className="min-h-screen bg-[color:var(--background)] text-[color:var(--foreground)]">
      <SiteNav />
      <main>
        <PageHeader
          eyebrow="The Portfolio"
          title="A focused position in the arrival economy."
          intro="Not a speculative pile of thousands of names — a deliberate, concentrated portfolio across the sectors that open first."
        />
        <section className="border-b border-[color:var(--border)]">
          <div className="mx-auto max-w-[1240px] px-6 md:px-10 py-20 md:py-28">
            <div className="grid md:grid-cols-3 gap-px bg-[color:var(--border)] border border-[color:var(--border)]">
              {cats.map((c) => (
                <a
                  key={c.href}
                  href={c.href}
                  className="group bg-[color:var(--background)] p-8 md:p-10 flex flex-col relative transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-24px_rgba(31,77,68,0.45)]"
                >
                  <h2 className="font-serif text-[28px] md:text-[32px] leading-[1.15] tracking-[-0.01em]">
                    {c.title}
                  </h2>
                  <p className="mt-5 text-[17px] text-[color:var(--muted-foreground)] leading-[1.65] flex-1">
                    {c.body}
                  </p>
                  <div className="mt-8 pt-6 border-t border-[color:var(--border)]">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[color:var(--muted-foreground)]">
                      {c.flagship ? "Representative Asset" : c.title}
                    </p>
                    <p className="mt-2 font-mono text-[14px] text-[color:var(--accent)] break-all">
                      {c.flagship ? c.asset : "Portfolio assets shared under inquiry."}
                    </p>
                    <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.18em] text-[color:var(--accent)] group-hover:translate-x-1 transition-transform">
                      Read more →
                    </p>
                  </div>
                  <span className="pointer-events-none absolute left-0 bottom-0 h-[2px] w-0 bg-[color:var(--accent)] transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </div>
            <p className="mt-10 text-[14px] italic text-[color:var(--muted-foreground)]">
              The full portfolio schedule is shared with qualified parties under inquiry.
            </p>
            <div className="mt-10 flex flex-wrap gap-6 items-center">
              <a
                href="/#inquire"
                className="inline-flex items-center bg-[color:var(--accent)] text-[color:var(--accent-foreground)] px-8 py-3.5 font-mono text-[11px] uppercase tracking-[0.18em] hover:opacity-90 transition-opacity"
              >
                Inquire about the portfolio
              </a>
              <a
                href="/approach"
                className="font-body text-[15px] border-b border-[color:var(--foreground)] hover:text-[color:var(--accent)] hover:border-[color:var(--accent)] transition-colors"
              >
                How it works →
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
