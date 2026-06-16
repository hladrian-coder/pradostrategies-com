import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";

export const Route = createFileRoute("/cubaanalytics")({
  head: () => ({
    meta: [
      { title: "CubaAnalytics — Intelligence & Advisory for the Cuban Transition" },
      {
        name: "description",
        content:
          "Intelligence and advisory services for investors, law firms, and corporations positioning for the Cuban transition. Reported from the ground.",
      },
      { property: "og:title", content: "CubaAnalytics — A Prado Strategies Company" },
      {
        property: "og:description",
        content:
          "Reported from the island. Not paraphrased from a desk. Intelligence for operators, attorneys, and investors.",
      },
    ],
    links: [{ rel: "canonical", href: "/cubaanalytics" }],
  }),
  component: CubaAnalyticsPage,
});

function useReveal() {
  const ref = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      el.querySelectorAll("[data-reveal]").forEach((n) => n.classList.add("reveal-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.remove("reveal");
            e.target.classList.add("reveal-in");
          }
        });
      },
      { threshold: 0.12 },
    );
    el.querySelectorAll("[data-reveal]").forEach((n) => {
      n.classList.add("reveal");
      io.observe(n);
    });
    return () => io.disconnect();
  }, []);
  return ref;
}

function Eyebrow({ children, num }: { children: ReactNode; num: string }) {
  return (
    <p className="mono-label text-[11px]" style={{ color: "var(--ca-gold)" }} data-reveal>
      § {num} · {children}
    </p>
  );
}

function Practice({ title, body }: { title: string; body: string }) {
  return (
    <div data-reveal>
      <div className="h-[2px] w-10 mb-5" style={{ background: "var(--ca-gold)" }} />
      <h4 className="font-serif text-[22px] md:text-[24px] leading-[1.15] font-semibold" style={{ color: "var(--ca-bone)" }}>
        {title}
      </h4>
      <p className="mt-3 text-[15.5px] leading-[1.6]" style={{ color: "var(--ca-muted)" }}>
        {body}
      </p>
    </div>
  );
}

function CubaAnalyticsPage() {
  const ref = useReveal();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const capabilities = [
    ["Political Risk Intelligence", "Real-time scenario analysis across collapse, negotiated transition, and gradual reform — reported, not speculated."],
    ["Market Entry Strategy", "Post-transition roadmaps built on decade-long relationships. When doors open, you'll know who to call."],
    ["Regulatory & Compliance", "OFAC expertise, sanctions monitoring, and transition-period guidance through Cuba's regulatory maze."],
    ["Crisis Monitoring", "Weekly briefings on political, economic, and emigration developments you can't get anywhere else."],
    ["Network Access & Brokerage", "Direct introductions to entrepreneurs, emigrants, and Miami networks positioned for post-transition deals."],
    ["Asset Due Diligence", "On-ground evaluation of properties and partnerships using access unavailable through traditional channels."],
  ] as const;

  const approach = [
    ["Primary-source reporting", "Every claim sourced to operators on the ground, not wire copy."],
    ["Scenario discipline", "Three transition pathways, tracked with falsifiable indicators."],
    ["Operator-grade outputs", "Briefings written for decision-makers, not for citation counts."],
  ] as const;

  return (
    <div
      ref={ref}
      className="min-h-screen relative overflow-hidden"
      style={{ background: "var(--ca-black)", color: "var(--ca-bone)" }}
    >
      {/* gold radial glow from top */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[640px]"
        style={{
          background:
            "radial-gradient(ellipse 75% 65% at 50% 0%, rgba(198,161,75,0.28) 0%, rgba(198,161,75,0.08) 40%, transparent 78%)",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px"
        style={{ background: "linear-gradient(to right, transparent, rgba(198,161,75,0.6), transparent)" }}
      />

      <div className="relative mx-auto max-w-[1280px] px-6 md:px-10">
        {/* Top parent link row */}
        <div className="pt-8 md:pt-10 flex flex-wrap items-center justify-between gap-3">
          <Link
            to="/"
            className="mono-label text-[11px] hover:text-[color:var(--ca-gold-light)] transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[color:var(--ca-gold)]"
            style={{ color: "var(--ca-gold)" }}
          >
            ← Prado Strategies
          </Link>
          <span className="mono-label text-[11px]" style={{ color: "var(--ca-muted)" }}>
            A Prado Strategies company
          </span>
        </div>

        {/* Header */}
        <header className="pt-16 md:pt-24 pb-8">
          <div className="flex flex-wrap items-center justify-between gap-4" data-reveal>
            <p className="mono-label text-[11px]" style={{ color: "var(--ca-gold)" }}>
              Dispatch № 001 · Havana / Miami
            </p>
            <p className="mono-label text-[11px]" style={{ color: "var(--ca-muted)" }}>
              A Prado Strategies company
            </p>
          </div>

          <div className="mt-14 md:mt-20 grid md:grid-cols-[1.5fr_1fr] gap-12 md:gap-16 items-end">
            <h1
              className="font-serif text-[40px] sm:text-[56px] md:text-[76px] leading-[1.02] tracking-[-0.02em]"
              style={{ color: "#FFFFFF" }}
              data-reveal
            >
              When Cuba changes, you'll need more than a think-tank report.
            </h1>
            <div data-reveal>
              <div
                className="font-serif text-[88px] md:text-[120px] leading-none tracking-[-0.03em]"
                style={{ color: "var(--ca-gold)" }}
              >
                10+
              </div>
              <p className="mt-3 mono-label text-[11px]" style={{ color: "var(--ca-muted)" }}>
                Years on the island
              </p>
            </div>
          </div>

          <p
            className="mt-12 max-w-[68ch] text-[19px] leading-[1.6]"
            style={{ color: "var(--ca-bone)", opacity: 0.85 }}
            data-reveal
          >
            Cuba's next chapter will be written by those who saw it coming. We provide intelligence
            and advisory services for investors, law firms, and corporations positioning for the
            transition — reported from the ground, not paraphrased from a desk.
          </p>
        </header>

        {/* Capabilities */}
        <section className="mt-16 md:mt-24">
          <Eyebrow num="A">Capabilities</Eyebrow>
          <h2
            className="mt-6 font-serif text-[34px] md:text-[48px] leading-[1.05] tracking-[-0.02em] max-w-[24ch]"
            style={{ color: "var(--ca-bone)" }}
            data-reveal
          >
            Six interlocking practices. One operating thesis.
          </h2>
          <div className="mt-14 grid sm:grid-cols-2 md:grid-cols-3 gap-x-10 gap-y-12 md:gap-y-14">
            {capabilities.map(([t, b]) => (
              <Practice key={t} title={t} body={b} />
            ))}
          </div>
        </section>

        {/* Approach */}
        <section className="mt-24 md:mt-32">
          <Eyebrow num="B">Approach</Eyebrow>
          <h2
            className="mt-6 font-serif text-[34px] md:text-[48px] leading-[1.05] tracking-[-0.02em] max-w-[26ch]"
            style={{ color: "var(--ca-bone)" }}
            data-reveal
          >
            Reported from the island. Not paraphrased from a desk.
          </h2>
          <div className="mt-14 grid md:grid-cols-3 gap-10 md:gap-12">
            {approach.map(([t, b]) => (
              <Practice key={t} title={t} body={b} />
            ))}
          </div>
        </section>

        {/* Weekly Dispatch */}
        <section
          className="mt-24 md:mt-32 border-t border-b py-14 md:py-16"
          style={{ borderColor: "rgba(198,161,75,0.25)" }}
        >
          <Eyebrow num="C">Weekly dispatch</Eyebrow>
          <div className="mt-6 grid md:grid-cols-[1.2fr_1fr] gap-10 items-end">
            <div>
              <h2
                className="font-serif text-[30px] md:text-[40px] leading-[1.08] tracking-[-0.02em]"
                style={{ color: "var(--ca-bone)" }}
                data-reveal
              >
                Stay ahead of the transition curve.
              </h2>
              <p className="mt-4 text-[17px]" style={{ color: "var(--ca-muted)" }} data-reveal>
                Timely intelligence delivered to a small list of operators, attorneys, and investors.
              </p>
            </div>
            <form
              onSubmit={(e: FormEvent<HTMLFormElement>) => {
                e.preventDefault();
                if (email) setSubscribed(true);
              }}
              className="flex flex-col gap-3"
              data-reveal
            >
              <div className="flex border-b" style={{ borderColor: "var(--ca-gold)" }}>
                <label htmlFor="ca-email" className="sr-only">Email address</label>
                <input
                  id="ca-email"
                  type="email"
                  required
                  placeholder="you@firm.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 bg-transparent py-3 text-[16px] outline-none placeholder:opacity-50 focus-visible:ring-0"
                  style={{ color: "var(--ca-bone)" }}
                />
                <button
                  type="submit"
                  className="mono-label text-[11px] px-5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--ca-gold-light)]"
                  style={{ color: "var(--ca-black)", background: "var(--ca-gold)" }}
                >
                  {subscribed ? "Subscribed" : "Subscribe"}
                </button>
              </div>
              <p className="mono-label text-[10px]" style={{ color: "var(--ca-muted)" }}>
                Vetted readership · No spam · Unsubscribe anytime
              </p>
            </form>
          </div>
        </section>

        {/* Engage */}
        <section className="mt-24 md:mt-32 pb-28 md:pb-40">
          <Eyebrow num="D">Engage</Eyebrow>
          <h2
            className="mt-6 font-serif text-[34px] md:text-[52px] leading-[1.04] tracking-[-0.02em]"
            style={{ color: "var(--ca-bone)" }}
            data-reveal
          >
            For when the stakes are real.
          </h2>
          <p
            className="mt-6 max-w-[60ch] text-[18px] leading-[1.6]"
            style={{ color: "var(--ca-muted)" }}
            data-reveal
          >
            Confidential engagements only. Tell us the decision you're trying to make — we respond
            within two business days with scope, references, and terms.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-8" data-reveal>
            <a
              href="mailto:contact@cubaanalytics.com"
              className="mono-label text-[11px] px-7 py-3.5 transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[color:var(--ca-gold-light)]"
              style={{ background: "var(--ca-gold)", color: "var(--ca-black)" }}
            >
              Secure channel →
            </a>
            <a
              href="mailto:contact@cubaanalytics.com"
              className="font-serif text-[18px] italic border-b focus:outline-none focus-visible:ring-1 focus-visible:ring-[color:var(--ca-gold-light)]"
              style={{ color: "var(--ca-bone)", borderColor: "var(--ca-gold)" }}
            >
              contact@cubaanalytics.com
            </a>
          </div>
        </section>
      </div>

      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-px"
        style={{ background: "linear-gradient(to right, transparent, rgba(198,161,75,0.5), transparent)" }}
      />
    </div>
  );
}
