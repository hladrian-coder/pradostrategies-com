import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef } from "react";

export const Route = createFileRoute("/cubaanalytics")({
  head: () => ({
    meta: [
      { title: "CubaAnalytics — Intelligence & Advisory for the Cuban Transition" },
      {
        name: "description",
        content:
          "Intelligence and advisory services for investors, law firms, and corporations positioning for Cuba's transition — reported from the ground.",
      },
      { property: "og:title", content: "CubaAnalytics — Intelligence & Advisory for the Cuban Transition" },
      {
        property: "og:description",
        content:
          "Intelligence and advisory services for investors, law firms, and corporations positioning for Cuba's transition — reported from the ground.",
      },
      { property: "og:url", content: "/cubaanalytics" },
    ],
    links: [{ rel: "canonical", href: "/cubaanalytics" }],
  }),
  component: CubaAnalytics,
});

const FONT_HEAD = '"EB Garamond", "Cormorant Garamond", Georgia, serif';
const FONT_MONO = '"Space Mono", "IBM Plex Mono", ui-monospace, monospace';

const COLORS = {
  bg: "#0E100C",
  panel: "#161812",
  gold: "#C6A14B",
  goldLight: "#DCC07C",
  bone: "#ECE7DC",
  muted: "#90917C",
  rule: "#2A2C25",
};

function useReveal() {
  const ref = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nodes = el.querySelectorAll<HTMLElement>("[data-ca-reveal]");
    if (prefersReduced) {
      nodes.forEach((n) => {
        n.style.opacity = "1";
        n.style.transform = "none";
      });
      return;
    }
    nodes.forEach((n) => {
      n.style.opacity = "0";
      n.style.transform = "translateY(14px)";
      n.style.transition = "opacity 900ms ease, transform 900ms ease";
    });
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const t = e.target as HTMLElement;
            t.style.opacity = "1";
            t.style.transform = "translateY(0)";
            io.unobserve(t);
          }
        });
      },
      { threshold: 0.12 },
    );
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);
  return ref;
}

function Eyebrow({ children, muted = false, className = "" }: { children: React.ReactNode; muted?: boolean; className?: string }) {
  return (
    <span
      className={className}
      style={{
        fontFamily: FONT_MONO,
        fontSize: "11px",
        letterSpacing: "0.2em",
        textTransform: "uppercase",
        color: muted ? COLORS.muted : COLORS.gold,
      }}
    >
      {children}
    </span>
  );
}

function CubaAnalytics() {
  const rootRef = useReveal();

  const capabilities = [
    {
      title: "Political Risk Intelligence",
      body: "Real-time scenario analysis across collapse, negotiated transition, and gradual reform — reported, not speculated.",
    },
    {
      title: "Market Entry Strategy",
      body: "Post-transition roadmaps built on decade-long relationships. When doors open, you'll know who to call.",
    },
    {
      title: "Regulatory & Compliance",
      body: "OFAC expertise, sanctions monitoring, and transition-period guidance through Cuba's regulatory maze.",
    },
    {
      title: "Crisis Monitoring",
      body: "Weekly briefings on political, economic, and emigration developments you can't get anywhere else.",
    },
    {
      title: "Network Access & Brokerage",
      body: "Direct introductions to entrepreneurs, emigrants, and Miami networks positioned for post-transition deals.",
    },
    {
      title: "Asset Due Diligence",
      body: "On-ground evaluation of properties and partnerships using access unavailable through traditional channels.",
    },
  ];

  const approach = [
    {
      title: "Primary-source reporting",
      body: "Every claim sourced to operators on the ground, not wire copy.",
    },
    {
      title: "Scenario discipline",
      body: "Three transition pathways, tracked with falsifiable indicators.",
    },
    {
      title: "Operator-grade outputs",
      body: "Briefings written for decision-makers, not for citation counts.",
    },
  ];

  return (
    <div
      ref={rootRef}
      style={{
        backgroundColor: COLORS.bg,
        color: COLORS.bone,
        fontFamily: FONT_HEAD,
        minHeight: "100vh",
      }}
    >
      {/* Top gold radial glow */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "640px",
          pointerEvents: "none",
          background:
            "radial-gradient(ellipse 800px 380px at 50% -60px, rgba(198,161,75,0.22), rgba(198,161,75,0.06) 45%, transparent 70%)",
          zIndex: 0,
        }}
      />

      <div style={{ position: "relative", zIndex: 1 }}>
        {/* Top utility bar */}
        <div
          style={{
            borderBottom: `1px solid ${COLORS.rule}`,
          }}
        >
          <div
            className="mx-auto max-w-[1180px] px-6 md:px-10"
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              height: "52px",
              gap: "16px",
              flexWrap: "wrap",
            }}
          >
            <a
              href="/"
              style={{
                fontFamily: FONT_MONO,
                fontSize: "11px",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: COLORS.bone,
                textDecoration: "none",
                borderBottom: "1px solid transparent",
                transition: "border-color 200ms ease, color 200ms ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = COLORS.gold;
                e.currentTarget.style.borderBottomColor = COLORS.gold;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = COLORS.bone;
                e.currentTarget.style.borderBottomColor = "transparent";
              }}
            >
              ← Prado Strategies
            </a>
            <Eyebrow muted>Prado Strategies is a trade name of Royal Palm Elite Services LLC</Eyebrow>
          </div>
        </div>

        {/* HEADER */}
        <header className="mx-auto max-w-[1180px] px-6 md:px-10 pt-16 md:pt-28 pb-20 md:pb-28">
          <div
            data-ca-reveal
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "16px",
              flexWrap: "wrap",
            }}
          >
            <Eyebrow>Dispatch № 001 · Havana / Miami</Eyebrow>
            <Eyebrow muted>Prado Strategies is a trade name of Royal Palm Elite Services LLC</Eyebrow>
          </div>

          <h1
            data-ca-reveal
            style={{
              fontFamily: FONT_HEAD,
              fontWeight: 500,
              color: COLORS.bone,
              fontSize: "clamp(40px, 6.5vw, 84px)",
              lineHeight: 1.04,
              letterSpacing: "-0.015em",
              marginTop: "40px",
              maxWidth: "20ch",
            }}
          >
            When Cuba changes, you'll need more than a think-tank report.
          </h1>

          <p
            data-ca-reveal
            style={{
              fontFamily: FONT_HEAD,
              fontWeight: 400,
              fontSize: "clamp(18px, 1.6vw, 22px)",
              lineHeight: 1.55,
              color: COLORS.bone,
              opacity: 0.92,
              marginTop: "32px",
              maxWidth: "62ch",
            }}
          >
            Cuba's next chapter will be written by those who saw it coming. We provide intelligence
            and advisory services for investors, law firms, and corporations positioning for the
            transition — reported from the ground, not paraphrased from a desk.
          </p>

          <div
            data-ca-reveal
            style={{
              marginTop: "64px",
              display: "flex",
              alignItems: "baseline",
              gap: "20px",
              borderTop: `1px solid ${COLORS.gold}`,
              paddingTop: "28px",
              maxWidth: "420px",
            }}
          >
            <span
              style={{
                fontFamily: FONT_HEAD,
                fontWeight: 500,
                color: COLORS.gold,
                fontSize: "clamp(64px, 9vw, 112px)",
                lineHeight: 1,
                letterSpacing: "-0.03em",
              }}
            >
              10+
            </span>
            <Eyebrow>Years on the Island</Eyebrow>
          </div>
        </header>

        {/* CAPABILITIES */}
        <section
          style={{ borderTop: `1px solid ${COLORS.rule}`, backgroundColor: COLORS.bg }}
          className="px-6 md:px-10 py-20 md:py-28"
        >
          <div className="mx-auto max-w-[1180px]">
            <Eyebrow>§ Capabilities</Eyebrow>
            <h2
              data-ca-reveal
              style={{
                fontFamily: FONT_HEAD,
                fontWeight: 500,
                color: COLORS.bone,
                fontSize: "clamp(32px, 4.2vw, 52px)",
                lineHeight: 1.1,
                letterSpacing: "-0.012em",
                marginTop: "20px",
                maxWidth: "22ch",
              }}
            >
              Six interlocking practices. One operating thesis.
            </h2>

            <div
              className="grid grid-cols-1 md:grid-cols-3 mt-16 md:mt-20"
              style={{ gap: "1px", backgroundColor: COLORS.rule, border: `1px solid ${COLORS.rule}` }}
            >
              {capabilities.map((c) => (
                <article
                  key={c.title}
                  data-ca-reveal
                  style={{
                    backgroundColor: COLORS.panel,
                    padding: "36px 32px",
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  <span
                    aria-hidden
                    style={{
                      display: "block",
                      width: "36px",
                      height: "2px",
                      backgroundColor: COLORS.gold,
                      marginBottom: "20px",
                    }}
                  />
                  <h3
                    style={{
                      fontFamily: FONT_HEAD,
                      fontWeight: 600,
                      color: COLORS.bone,
                      fontSize: "22px",
                      lineHeight: 1.2,
                      letterSpacing: "-0.005em",
                    }}
                  >
                    {c.title}
                  </h3>
                  <p
                    style={{
                      fontFamily: FONT_HEAD,
                      fontSize: "17px",
                      lineHeight: 1.55,
                      color: COLORS.bone,
                      opacity: 0.85,
                      marginTop: "12px",
                    }}
                  >
                    {c.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* APPROACH */}
        <section
          style={{ borderTop: `1px solid ${COLORS.rule}`, backgroundColor: COLORS.panel }}
          className="px-6 md:px-10 py-20 md:py-28"
        >
          <div className="mx-auto max-w-[1180px]">
            <Eyebrow>§ Approach</Eyebrow>
            <h2
              data-ca-reveal
              style={{
                fontFamily: FONT_HEAD,
                fontWeight: 500,
                color: COLORS.bone,
                fontSize: "clamp(32px, 4.2vw, 52px)",
                lineHeight: 1.1,
                letterSpacing: "-0.012em",
                marginTop: "20px",
                maxWidth: "24ch",
              }}
            >
              Reported from the island. Not paraphrased from a desk.
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12 mt-16">
              {approach.map((a) => (
                <div key={a.title} data-ca-reveal>
                  <span
                    aria-hidden
                    style={{
                      display: "block",
                      width: "100%",
                      height: "1px",
                      backgroundColor: COLORS.gold,
                      marginBottom: "24px",
                    }}
                  />
                  <h3
                    style={{
                      fontFamily: FONT_HEAD,
                      fontWeight: 600,
                      color: COLORS.bone,
                      fontSize: "22px",
                      lineHeight: 1.25,
                    }}
                  >
                    {a.title}
                  </h3>
                  <p
                    style={{
                      fontFamily: FONT_HEAD,
                      fontSize: "17px",
                      lineHeight: 1.6,
                      color: COLORS.bone,
                      opacity: 0.85,
                      marginTop: "12px",
                    }}
                  >
                    {a.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ENGAGE */}
        <section
          style={{ borderTop: `1px solid ${COLORS.rule}`, backgroundColor: COLORS.bg }}
          className="px-6 md:px-10 py-20 md:py-28"
        >
          <div className="mx-auto max-w-[1180px]">
            <Eyebrow>§ Engage</Eyebrow>
            <h2
              data-ca-reveal
              style={{
                fontFamily: FONT_HEAD,
                fontWeight: 500,
                color: COLORS.bone,
                fontSize: "clamp(32px, 4.6vw, 56px)",
                lineHeight: 1.08,
                letterSpacing: "-0.012em",
                marginTop: "20px",
                maxWidth: "20ch",
              }}
            >
              For when the stakes are real.
            </h2>
            <p
              data-ca-reveal
              style={{
                fontFamily: FONT_HEAD,
                fontSize: "19px",
                lineHeight: 1.6,
                color: COLORS.bone,
                opacity: 0.9,
                marginTop: "28px",
                maxWidth: "60ch",
              }}
            >
              Confidential engagements only. Tell us the decision you're trying to make — we respond
              within two business days with scope, references, and terms.
            </p>

            <div data-ca-reveal style={{ marginTop: "40px" }}>
              <a
                href="mailto:contact@pradostrategies.com"
                style={{
                  display: "inline-block",
                  backgroundColor: COLORS.gold,
                  color: COLORS.bg,
                  fontFamily: FONT_MONO,
                  fontSize: "12px",
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  padding: "16px 28px",
                  textDecoration: "none",
                  transition: "background-color 200ms ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = COLORS.goldLight)}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = COLORS.gold)}
              >
                Start a conversation →
              </a>
              <div style={{ marginTop: "20px" }}>
                <a
                  href="mailto:contact@pradostrategies.com"
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: "13px",
                    color: COLORS.bone,
                    textDecoration: "none",
                    borderBottom: `1px solid ${COLORS.rule}`,
                    paddingBottom: "2px",
                  }}
                >
                  contact@pradostrategies.com
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer
          style={{ borderTop: `1px solid ${COLORS.rule}`, backgroundColor: COLORS.bg }}
          className="px-6 md:px-10 py-12"
        >
          <div
            className="mx-auto max-w-[1180px]"
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "16px",
              flexWrap: "wrap",
            }}
          >
            <Eyebrow muted>CubaAnalytics · Havana / Miami</Eyebrow>
            <a
              href="/"
              style={{
                fontFamily: FONT_MONO,
                fontSize: "11px",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: COLORS.gold,
                textDecoration: "none",
              }}
            >
              ← Prado Strategies
            </a>
          </div>
        </footer>
      </div>

      <style>{`
        a:focus-visible, button:focus-visible {
          outline: 2px solid ${COLORS.gold};
          outline-offset: 3px;
        }
      `}</style>
    </div>
  );
}
