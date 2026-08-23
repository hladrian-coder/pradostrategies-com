import { createFileRoute } from "@tanstack/react-router";
import { SiteNav, SiteFooter, PageHeader } from "@/components/site-chrome";

const TITLE = "How It Works — Acquiring a Cuba Domain Asset | Prado Strategies";
const DESC =
  "Inquire, evaluate, transact — how Prado Strategies structures acquisition, license, and partnership deals for premium Cuba domain assets, through recognized escrow.";

export const Route = createFileRoute("/approach")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://pradostrategies.com/approach" },
    ],
    links: [{ rel: "canonical", href: "https://pradostrategies.com/approach" }],
  }),
  component: ApproachPage,
});

const steps = [
  {
    h: "Inquire.",
    body: "Tell us which category or asset interests you and the nature of your interest.",
  },
  {
    h: "Evaluate.",
    body: "We share the relevant portfolio details and discuss structure — outright acquisition, long-term license, option, or partnership.",
  },
  {
    h: "Transact.",
    body: "Clean transfer through a recognized escrow, fully documented and compliant.",
  },
];

function ApproachPage() {
  return (
    <div className="min-h-screen bg-[color:var(--background)] text-[color:var(--foreground)]">
      <SiteNav />
      <main>
        <PageHeader
          eyebrow="Approach"
          title="How it works."
          intro="Acquisition, license, and partnership inquiries are received in confidence and answered personally."
        />
        <section className="border-b border-[color:var(--border)]">
          <div className="mx-auto max-w-[1240px] px-6 md:px-10 py-20 md:py-28">
            <ol className="grid md:grid-cols-3 gap-px bg-[color:var(--border)] border border-[color:var(--border)]">
              {steps.map((s) => (
                <li key={s.h} className="bg-[color:var(--background)] p-8 md:p-10">
                  <h2 className="font-serif text-[26px] tracking-[-0.01em]">{s.h}</h2>
                  <p className="mt-3 text-[17px] text-[color:var(--muted-foreground)] leading-[1.6]">
                    {s.body}
                  </p>
                </li>
              ))}
            </ol>
            <div className="mt-12 flex flex-wrap items-center gap-6">
              <a
                href="/#inquire"
                className="inline-flex items-center bg-[color:var(--accent)] text-[color:var(--accent-foreground)] px-8 py-3.5 font-mono text-[11px] uppercase tracking-[0.18em] hover:opacity-90 transition-opacity"
              >
                Begin a conversation
              </a>
              <a
                href="/portfolio"
                className="font-body text-[15px] border-b border-[color:var(--foreground)] hover:text-[color:var(--accent)] hover:border-[color:var(--accent)] transition-colors"
              >
                View the portfolio →
              </a>
            </div>
          </div>
        </section>
        <section className="border-b border-[color:var(--border)]">
          <div className="mx-auto max-w-[1240px] px-6 md:px-10 py-20 md:py-24 grid md:grid-cols-[200px_1fr] gap-12">
            <div>
              <p className="eyebrow">Compliance</p>
            </div>
            <p className="measure text-[18px] text-[color:var(--muted-foreground)] leading-[1.7]">
              Prado Strategies holds and transfers domain names — lawful assets under U.S.
              jurisdiction. The portfolio is held as a long-term position and is not engaged in any
              restricted Cuban transactions. All dealings are conducted in compliance with U.S. law.
            </p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
