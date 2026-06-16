import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Prado Strategies — Havana / Miami Holding Company" },
      {
        name: "description",
        content:
          "Prado Strategies is a Havana/Miami holding company for the Cuban transition — parent of CubaAnalytics and Strategic Assets.",
      },
      { property: "og:title", content: "Prado Strategies — Havana / Miami Holding Company" },
      {
        property: "og:description",
        content:
          "Intelligence and strategic assets for the Cuban transition. Parent of CubaAnalytics and Strategic Assets.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function useReveal() {
  const ref = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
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

function Lighthouse({
  className = "",
  stroke = "currentColor",
  beam = false,
  beamColor = "#B0894C",
}: {
  className?: string;
  stroke?: string;
  beam?: boolean;
  beamColor?: string;
}) {
  // Minimal lighthouse-on-a-fort emblem
  return (
    <svg viewBox="0 0 200 240" className={className} aria-hidden="true">
      {beam && (
        <g opacity="0.55">
          <defs>
            <radialGradient id="beamGlow" cx="50%" cy="22%" r="55%">
              <stop offset="0%" stopColor={beamColor} stopOpacity="0.55" />
              <stop offset="60%" stopColor={beamColor} stopOpacity="0.08" />
              <stop offset="100%" stopColor={beamColor} stopOpacity="0" />
            </radialGradient>
            <linearGradient id="beamLeft" x1="100" y1="55" x2="20" y2="120" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor={beamColor} stopOpacity="0.45" />
              <stop offset="100%" stopColor={beamColor} stopOpacity="0" />
            </linearGradient>
            <linearGradient id="beamRight" x1="100" y1="55" x2="180" y2="120" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor={beamColor} stopOpacity="0.45" />
              <stop offset="100%" stopColor={beamColor} stopOpacity="0" />
            </linearGradient>
          </defs>
          <circle cx="100" cy="55" r="80" fill="url(#beamGlow)" />
          <polygon points="100,55 10,140 10,90" fill="url(#beamLeft)" />
          <polygon points="100,55 190,140 190,90" fill="url(#beamRight)" />
        </g>
      )}
      <g fill="none" stroke={stroke} strokeWidth="3.5" strokeLinecap="square" strokeLinejoin="miter">
        {/* lantern roof */}
        <path d="M100 18 L100 32" />
        <path d="M82 44 L100 32 L118 44" />
        {/* lantern room */}
        <rect x="86" y="44" width="28" height="22" />
        <line x1="86" y1="55" x2="114" y2="55" />
        {/* gallery */}
        <rect x="80" y="66" width="40" height="6" />
        {/* tower (tapered) */}
        <path d="M86 72 L82 150 L118 150 L114 72 Z" />
        <line x1="84" y1="100" x2="116" y2="100" />
        <line x1="83" y1="125" x2="117" y2="125" />
        {/* window */}
        <rect x="95" y="108" width="10" height="14" />
        {/* fort base */}
        <path d="M40 150 L40 200 L160 200 L160 150 Z" />
        {/* crenellations */}
        <path d="M40 150 L40 142 L52 142 L52 150 M64 150 L64 142 L76 142 L76 150 M88 150 L88 142 L100 142 L100 150 M112 150 L112 142 L124 142 L124 150 M136 150 L136 142 L148 142 L148 150 M160 150 L160 142 L148 142" />
        {/* fort arch */}
        <path d="M88 200 L88 178 Q100 168 112 178 L112 200" />
        {/* ground */}
        <line x1="20" y1="200" x2="180" y2="200" />
        <line x1="20" y1="210" x2="180" y2="210" strokeDasharray="4 6" />
      </g>
    </svg>
  );
}

function NavMark({ tone = "prado" }: { tone?: "prado" | "ca" }) {
  const color = tone === "prado" ? "var(--prado-green)" : "var(--ca-gold)";
  const text = tone === "prado" ? "var(--prado-green)" : "var(--ca-bone)";
  return (
    <a href="#top" className="flex items-center gap-3 group">
      <Lighthouse className="h-8 w-auto" stroke={color} />
      <span
        className="mono-label text-[11px]"
        style={{ color: text, letterSpacing: "0.22em" }}
      >
        Prado Strategies
      </span>
    </a>
  );
}

function Nav() {
  const links = [
    ["Portfolio", "#portfolio", false],
    ["Intelligence", "/cubaanalytics", true],
    ["Approach", "#approach", false],
    ["Contact", "#engage", false],
  ] as const;
  return (
    <header className="sticky top-0 z-50 border-b border-[color:var(--border)]" style={{ background: "rgba(242,235,218,0.82)", backdropFilter: "blur(10px)" }}>
      <nav className="mx-auto max-w-[1280px] px-6 md:px-10 h-16 md:h-[72px] flex items-center justify-between">
        <NavMark />
        <ul className="hidden md:flex items-center gap-9">
          {links.map(([label, href, isRoute]) => (
            <li key={href}>
              {isRoute ? (
                <Link
                  to={href}
                  className="mono-label text-[11px] text-[color:var(--prado-green)] hover:text-[color:var(--brass)] transition-colors"
                >
                  {label}
                </Link>
              ) : (
                <a
                  href={href}
                  className="mono-label text-[11px] text-[color:var(--prado-green)] hover:text-[color:var(--brass)] transition-colors"
                >
                  {label}
                </a>
              )}
            </li>
          ))}
        </ul>
        <a
          href="#engage"
          className="mono-label text-[11px] px-4 py-2 border border-[color:var(--prado-green)] text-[color:var(--prado-green)] hover:bg-[color:var(--prado-green)] hover:text-[color:var(--prado-cream)] transition-colors"
        >
          Request a briefing →
        </a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative border-b border-[color:var(--border)]">
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 pt-20 md:pt-28 pb-20 md:pb-28 grid md:grid-cols-[1.25fr_1fr] gap-12 md:gap-16 items-center">
        <div>
          <p className="mono-label text-[11px]" style={{ color: "var(--brass)" }} data-reveal>
            Havana / Miami · Est. for the transition
          </p>
          <h1
            className="mt-10 font-serif text-[44px] sm:text-[64px] md:text-[84px] leading-[1.02] tracking-[-0.02em] text-[color:var(--prado-green)] max-w-[14ch]"
            data-reveal
          >
            Positioned before the door{" "}
            <em className="italic font-medium" style={{ color: "var(--prado-green-mid)" }}>
              opens.
            </em>
          </h1>
          <p
            className="mt-10 max-w-[60ch] text-[20px] leading-[1.55] text-[color:var(--prado-green)]/85"
            data-reveal
          >
            A holding company for the Cuban transition — intelligence and strategic assets,
            built on a decade of relationships on the island.
          </p>
          <p
            className="mt-12 mono-label text-[11px]"
            style={{ color: "var(--brass)" }}
            data-reveal
          >
            23.1136° N, 82.3666° W · Faro del Morro
          </p>
        </div>
        <div className="relative flex justify-center md:justify-end" data-reveal>
          <Lighthouse
            className="w-[280px] md:w-[400px] h-auto"
            stroke="var(--prado-green)"
            beam
            beamColor="#B0894C"
          />
        </div>
      </div>
    </section>
  );
}

function Portfolio() {
  return (
    <section id="portfolio" className="border-b border-[color:var(--border)]">
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 py-24 md:py-32">
        <p className="mono-label text-[11px]" style={{ color: "var(--brass)" }} data-reveal>
          § Portfolio
        </p>
        <h2 className="mt-6 font-serif text-[40px] md:text-[64px] leading-[1.04] tracking-[-0.02em] text-[color:var(--prado-green)]" data-reveal>
          The portfolio.
        </h2>

        <div className="mt-16 md:mt-20 grid md:grid-cols-2 gap-6 md:gap-8">
          {/* CubaAnalytics — highlighted */}
          <article
            className="relative p-10 md:p-12 transition-transform duration-300 hover:-translate-y-1"
            style={{ background: "var(--prado-green)", color: "var(--prado-cream)" }}
            data-reveal
          >
            <p className="mono-label text-[11px]" style={{ color: "var(--ca-gold-light)" }}>
              § 01 · Division
            </p>
            <h3 className="mt-6 font-serif text-[36px] md:text-[42px] leading-[1.05] tracking-[-0.015em]" style={{ color: "var(--prado-cream)" }}>
              CubaAnalytics
            </h3>
            <p className="mt-5 text-[17px] leading-[1.6]" style={{ color: "var(--prado-cream)", opacity: 0.85 }}>
              Intelligence & advisory for investors and law firms positioning for the transition.
              Reported from the ground.
            </p>
            <Link
              to="/cubaanalytics"
              className="mt-10 inline-flex items-center mono-label text-[11px] pb-1 border-b"
              style={{ color: "var(--ca-gold-light)", borderColor: "var(--ca-gold)" }}
            >
              Read the dispatch →
            </Link>
          </article>

          {/* Strategic Assets */}
          <article
            className="relative p-10 md:p-12 border border-[color:var(--border)] bg-[color:var(--prado-cream-soft)] transition-transform duration-300 hover:-translate-y-1"
            data-reveal
          >
            <p className="mono-label text-[11px]" style={{ color: "var(--brass)" }}>
              § 02 · Holdings
            </p>
            <h3 className="mt-6 font-serif text-[36px] md:text-[42px] leading-[1.05] tracking-[-0.015em] text-[color:var(--prado-green)]">
              Strategic Assets
            </h3>
            <p className="mt-5 text-[17px] leading-[1.6] text-[color:var(--prado-green)]/80">
              A curated portfolio of premium Cuba aviation, maritime, and brand domains —
              one owner per name, ever.
            </p>
            <a
              href="#engage"
              className="mt-10 inline-flex items-center mono-label text-[11px] pb-1 border-b"
              style={{ color: "var(--prado-green)", borderColor: "var(--brass)" }}
            >
              Inquire →
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}

function CapabilityCard({ title, body }: { title: string; body: string }) {
  return (
    <div data-reveal className="group">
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

function CaSectionLabel({ children, num }: { children: ReactNode; num: string }) {
  return (
    <p className="mono-label text-[11px]" style={{ color: "var(--ca-gold)" }} data-reveal>
      § {num} · {children}
    </p>
  );
}

function CubaAnalytics() {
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
    <section
      id="intelligence"
      className="relative overflow-hidden"
      style={{ background: "var(--ca-black)", color: "var(--ca-bone)" }}
    >
      {/* gold glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[500px]"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 0%, rgba(198,161,75,0.22) 0%, rgba(198,161,75,0.06) 40%, transparent 75%)",
        }}
      />
      {/* top hairline */}
      <div className="absolute inset-x-0 top-0 h-px" style={{ background: "linear-gradient(to right, transparent, rgba(198,161,75,0.6), transparent)" }} />

      <div className="relative mx-auto max-w-[1280px] px-6 md:px-10 pt-20 md:pt-28 pb-24 md:pb-32">
        {/* Header row */}
        <div className="flex flex-wrap items-center justify-between gap-4" data-reveal>
          <p className="mono-label text-[11px]" style={{ color: "var(--ca-gold)" }}>
            Dispatch № 001 · Havana / Miami
          </p>
          <p className="mono-label text-[11px]" style={{ color: "var(--ca-muted)" }}>
            A Prado Strategies company
          </p>
        </div>

        <div className="mt-14 md:mt-20 grid md:grid-cols-[1.5fr_1fr] gap-12 md:gap-16 items-end">
          <h2
            className="font-serif text-[40px] sm:text-[56px] md:text-[72px] leading-[1.02] tracking-[-0.02em]"
            style={{ color: "#FFFFFF" }}
            data-reveal
          >
            When Cuba changes, you'll need more than a think-tank report.
          </h2>
          <div data-reveal>
            <div className="font-serif text-[88px] md:text-[120px] leading-none tracking-[-0.03em]" style={{ color: "var(--ca-gold)" }}>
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

        {/* Capabilities */}
        <div className="mt-24 md:mt-32">
          <CaSectionLabel num="A">Capabilities</CaSectionLabel>
          <h3
            className="mt-6 font-serif text-[34px] md:text-[48px] leading-[1.05] tracking-[-0.02em] max-w-[24ch]"
            style={{ color: "var(--ca-bone)" }}
            data-reveal
          >
            Six interlocking practices. One operating thesis.
          </h3>
          <div className="mt-14 grid sm:grid-cols-2 md:grid-cols-3 gap-x-10 gap-y-12 md:gap-y-14">
            {capabilities.map(([t, b]) => (
              <CapabilityCard key={t} title={t} body={b} />
            ))}
          </div>
        </div>

        {/* Approach */}
        <div id="approach" className="mt-24 md:mt-32">
          <CaSectionLabel num="B">Approach</CaSectionLabel>
          <h3
            className="mt-6 font-serif text-[34px] md:text-[48px] leading-[1.05] tracking-[-0.02em] max-w-[26ch]"
            style={{ color: "var(--ca-bone)" }}
            data-reveal
          >
            Reported from the island. Not paraphrased from a desk.
          </h3>
          <div className="mt-14 grid md:grid-cols-3 gap-10 md:gap-12">
            {approach.map(([t, b]) => (
              <div key={t} data-reveal>
                <div className="h-[2px] w-10 mb-5" style={{ background: "var(--ca-gold)" }} />
                <h4 className="font-serif text-[22px] md:text-[24px] font-semibold" style={{ color: "var(--ca-bone)" }}>
                  {t}
                </h4>
                <p className="mt-3 text-[15.5px] leading-[1.6]" style={{ color: "var(--ca-muted)" }}>
                  {b}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Weekly Dispatch */}
        <div className="mt-24 md:mt-32 border-t border-b py-14 md:py-16" style={{ borderColor: "rgba(198,161,75,0.25)" }}>
          <CaSectionLabel num="C">Weekly dispatch</CaSectionLabel>
          <div className="mt-6 grid md:grid-cols-[1.2fr_1fr] gap-10 items-end">
            <div>
              <h3 className="font-serif text-[30px] md:text-[40px] leading-[1.08] tracking-[-0.02em]" style={{ color: "var(--ca-bone)" }} data-reveal>
                Stay ahead of the transition curve.
              </h3>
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
                <input
                  type="email"
                  required
                  placeholder="you@firm.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 bg-transparent py-3 text-[16px] outline-none placeholder:opacity-50"
                  style={{ color: "var(--ca-bone)" }}
                />
                <button
                  type="submit"
                  className="mono-label text-[11px] px-5"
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
        </div>

        {/* Engage */}
        <div id="engage" className="mt-24 md:mt-32">
          <CaSectionLabel num="D">Engage</CaSectionLabel>
          <h3
            className="mt-6 font-serif text-[34px] md:text-[52px] leading-[1.04] tracking-[-0.02em]"
            style={{ color: "var(--ca-bone)" }}
            data-reveal
          >
            For when the stakes are real.
          </h3>
          <p className="mt-6 max-w-[60ch] text-[18px] leading-[1.6]" style={{ color: "var(--ca-muted)" }} data-reveal>
            Confidential engagements only. Tell us the decision you're trying to make — we respond
            within two business days with scope, references, and terms.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-8" data-reveal>
            <a
              href="mailto:contact@cubaanalytics.com"
              className="mono-label text-[11px] px-7 py-3.5 transition-opacity hover:opacity-90"
              style={{ background: "var(--ca-gold)", color: "var(--ca-black)" }}
            >
              Secure channel →
            </a>
            <a
              href="mailto:contact@cubaanalytics.com"
              className="font-serif text-[18px] italic border-b"
              style={{ color: "var(--ca-bone)", borderColor: "var(--ca-gold)" }}
            >
              contact@cubaanalytics.com
            </a>
          </div>
        </div>
      </div>

      {/* bottom hairline */}
      <div className="absolute inset-x-0 bottom-0 h-px" style={{ background: "linear-gradient(to right, transparent, rgba(198,161,75,0.5), transparent)" }} />
    </section>
  );
}

function Footer() {
  return (
    <footer style={{ background: "var(--prado-green)", color: "var(--prado-cream)" }}>
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 py-16 grid md:grid-cols-3 gap-12 items-start">
        <div className="min-w-0 flex items-center gap-3">
          <Lighthouse className="h-9 w-auto" stroke="var(--prado-cream)" />
          <span className="mono-label text-[11px]" style={{ color: "var(--prado-cream)", letterSpacing: "0.22em" }}>
            Prado Strategies
          </span>
        </div>
        <ul className="flex flex-wrap gap-x-8 gap-y-3">
          {[
            ["Portfolio", "#portfolio"],
            ["CubaAnalytics", "#intelligence"],
            ["Contact", "#engage"],
          ].map(([l, h]) => (
            <li key={h}>
              <a
                href={h}
                className="mono-label text-[11px] hover:text-[color:var(--ca-gold-light)] transition-colors"
                style={{ color: "var(--prado-cream)" }}
              >
                {l}
              </a>
            </li>
          ))}
        </ul>
        <div className="md:text-right space-y-2">
          <p className="mono-label text-[10px]" style={{ color: "var(--prado-cream)", opacity: 0.7 }}>
            © 2026 Prado Strategies — Coral Gables, FL
          </p>
          <p className="mono-label text-[10px]" style={{ color: "var(--prado-cream)", opacity: 0.55 }}>
            CubaAnalytics · Strategic Assets
          </p>
        </div>
      </div>
    </footer>
  );
}

function Index() {
  const ref = useReveal();
  return (
    <div ref={ref} className="min-h-screen">
      <Nav />
      <main>
        <Hero />
        <Portfolio />
        <CubaAnalytics />
      </main>
      <Footer />
    </div>
  );
}
