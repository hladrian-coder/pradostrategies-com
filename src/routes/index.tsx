import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type FormEvent } from "react";
import heroPrado from "@/assets/hero-prado.jpg.asset.json";
import { SiteNav, SiteFooter } from "@/components/site-chrome";


export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Prado Strategies — Premium Cuba Domain Portfolio" },
      {
        name: "description",
        content:
          "A curated portfolio of premium Cuba domain names — the digital infrastructure of the island's reopening. Available to qualified parties.",
      },
      { property: "og:title", content: "Prado Strategies — Strategic Digital Assets for Cuba's Arrival Economy" },
      {
        property: "og:description",
        content:
          "A private holding company positioned across airports, private aviation, and maritime infrastructure naming assets for a post-normalization Cuba.",
      },
      { property: "og:url", content: "https://pradostrategies.com/" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "https://pradostrategies.com/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Prado Strategies",
          url: "https://pradostrategies.com",
          logo: "https://pradostrategies.com/__l5e/assets-v1/67a581c7-e40e-43d6-9182-e0d2a630fe2a/prado-logo-header-tight.png",
          description:
            "A private holding company positioned across airports, private aviation, and maritime infrastructure naming assets for a post-normalization Cuba.",
          email: "contact@pradostrategies.com",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Miami",
            addressRegion: "FL",
            addressCountry: "US",
          },
        }),
      },
    ],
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

function Nav() {
  const links = [
    ["Opportunity", "#thesis"],
    ["Portfolio", "#portfolio"],
    ["Approach", "#approach"],
    ["Inquire", "#inquire"],
  ] as const;
  return (
    <header className="sticky top-0 z-50 bg-[color:var(--background)]/90 backdrop-blur-sm border-b border-[color:var(--border)]">
      <nav className="mx-auto max-w-[1240px] px-4 sm:px-6 md:px-10 h-20 md:h-28 flex items-center justify-between gap-4">
        <a href="#top" className="flex items-center min-w-0">
          <img
            src="/__l5e/assets-v1/67a581c7-e40e-43d6-9182-e0d2a630fe2a/prado-logo-header-tight.png"
            alt="Prado Strategies"
            className="h-16 md:h-28 w-auto"
          />
        </a>
        <ul className="hidden md:flex items-center gap-8">
          {links.slice(0, 3).map(([label, href]) => (
            <li key={href}>
              <a
                href={href}
                className="font-mono text-[11px] uppercase tracking-[0.18em] text-[color:var(--foreground)] hover:text-[color:var(--accent)] transition-colors"
              >
                {label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="/cubaanalytics"
              className="font-mono text-[11px] uppercase tracking-[0.18em] text-[color:var(--foreground)] hover:text-[color:var(--accent)] transition-colors"
            >
              Advisory
            </a>
          </li>
          <li>
            <a
              href="#inquire"
              className="font-mono text-[11px] uppercase tracking-[0.18em] px-3 py-1.5 border border-[color:var(--accent)] text-[color:var(--accent)] hover:bg-[color:var(--accent)] hover:text-[color:var(--accent-foreground)] transition-colors"
            >
              Inquire
            </a>
          </li>
        </ul>
        <a
          href="#inquire"
          className="md:hidden font-mono text-[11px] uppercase tracking-[0.18em] px-3 py-1.5 border border-[color:var(--accent)] text-[color:var(--accent)]"
        >
          Inquire
        </a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative isolate border-b border-[color:var(--border)] overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src={heroPrado.url}
          alt="Paseo del Prado promenade in Havana, Cuba"
          className="w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(20,30,28,0.45) 0%, rgba(20,30,28,0.6) 50%, rgba(15,22,20,0.78) 100%)",
          }}
        />
      </div>
      <div className="relative z-10 mx-auto max-w-[1240px] px-6 md:px-10 pt-24 md:pt-36 pb-20 md:pb-28 text-[#F6F3EC]">
        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#F6F3EC]" data-reveal style={{ textShadow: "0 1px 8px rgba(0,0,0,0.6)" }}>
          Cuban Domains · Holding Company
        </p>
        <h1
          className="mt-8 font-serif text-[44px] sm:text-[64px] md:text-[88px] leading-[1.02] tracking-[-0.02em] max-w-[14ch] text-[#F6F3EC]"
          style={{ textShadow: "0 2px 24px rgba(0,0,0,0.45)" }}
          data-reveal
        >
          The names a new Cuba will be built on.
        </h1>
        <p
          className="mt-10 measure text-[19px] leading-[1.6] text-[#E8E3D5]"
          data-reveal
        >
          Prado Strategies holds a curated portfolio of premium Cuba domain names — the digital
          infrastructure of the island's eventual reopening. Acquired early, held with intent, and
          available to qualified parties.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-6" data-reveal>
          <a
            href="#inquire"
            className="inline-flex items-center px-6 py-3 font-mono text-[11px] uppercase tracking-[0.18em] transition-colors"
            style={{ backgroundColor: "var(--brass)", color: "#1C1A17" }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#8E6B2E")}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "var(--brass)")}
          >
            Inquire about the portfolio
          </a>
          <a
            href="#thesis"
            className="font-body text-[15px] text-[#F6F3EC] border-b border-[#F6F3EC] hover:text-[color:var(--brass)] hover:border-[color:var(--brass)] transition-colors"
          >
            Read the opportunity →
          </a>
        </div>
      </div>
      <div className="relative z-10 border-t border-[color:var(--border)]/30">
        <div className="mx-auto max-w-[1240px] px-6 md:px-10 py-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#C9C3B2]">
            Aviation · Airports · Maritime · Arrival Infrastructure
          </p>
        </div>
      </div>
    </section>
  );
}

function Thesis() {
  const points = [
    {
      lead: "A market frozen in time, on the edge of thaw.",
      body: "Cuba is the last major closed market in the Western Hemisphere — ninety miles from the United States, with a diaspora of over two million concentrated in Florida. Every shift in U.S. policy moves the timeline. The question has never been if the market opens, but when — and who is positioned when it does.",
    },
    {
      lead: "The first economy to move will be arrival.",
      body: "When markets open, capital and people arrive before anything else is built. Airports, private aviation, ground services, and marinas are the first infrastructure to matter — and the digital front doors to that infrastructure are finite. Most were never registered with intent. We registered the ones that were.",
    },
    {
      lead: "Digital real estate is claimed once.",
      body: "A premium category domain is a deeded asset: there is exactly one havanainternationalairport.com. Unlike a brand, it cannot be out-competed or rebuilt — only acquired. The window to assemble a coherent position closes the moment the market's attention turns to Cuba.",
    },
  ];
  return (
    <section id="thesis" className="border-b border-[color:var(--border)]">
      <div className="mx-auto max-w-[1240px] px-6 md:px-10 py-24 md:py-32">
        <p className="eyebrow" data-reveal>
          The Opportunity
        </p>
        <h2
          className="mt-6 font-serif text-[40px] md:text-[60px] leading-[1.05] tracking-[-0.015em] max-w-[16ch]"
          data-reveal
        >
          Why Cuba. Why now.
        </h2>
        <div className="mt-16 md:mt-20 grid gap-12 md:gap-16">
          {points.map((p, i) => (
            <div
              key={i}
              className="pt-10 border-t border-[color:var(--border)]"
              data-reveal
            >
              <div className="measure">
                <h3 className="font-serif text-[26px] md:text-[30px] leading-[1.2] tracking-[-0.01em] text-[color:var(--foreground)]">
                  {p.lead}
                </h3>
                <p className="mt-5 text-[18px] text-[color:var(--muted-foreground)] leading-[1.7]">
                  {p.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Portfolio() {
  const cats = [
    {
      title: "Airports & Gateways",
      body: "The primary international entry points and VIP-terminal services — the highest-intent search targets in any normalized travel market. The names travelers, transfer operators, and media reach for first.",
      asset: "havanainternationalairport.com",
      flagship: true,
    },
    {
      title: "Private Aviation",
      body: "Executive aviation, FBO, and flight-support assets built on the naming conventions of the global private-jet industry — the sector that moves first when borders soften and the names a future operator would rather own than work around.",
      asset: null,
    },
    {
      title: "Maritime & Coastal",
      body: "Marina and coastal assets in Cuba's most strategically positioned harbors and dive coasts — scarce names tied to a sector that foreign capital pursues early in any transition.",
      asset: null,
    },
  ];
  return (
    <section id="portfolio" className="border-b border-[color:var(--border)] bg-[color:var(--background-alt)]">
      <div className="mx-auto max-w-[1240px] px-6 md:px-10 py-24 md:py-32">
        <p className="eyebrow" data-reveal>
          The Portfolio
        </p>
        <h2
          className="mt-6 font-serif text-[40px] md:text-[60px] leading-[1.05] tracking-[-0.015em] max-w-[18ch]"
          data-reveal
        >
          A focused position in the arrival economy.
        </h2>
        <p
          className="mt-8 measure text-[19px] text-[color:var(--muted-foreground)]"
          data-reveal
        >
          Not a speculative pile of thousands of names — a deliberate, concentrated portfolio across
          the sectors that open first.
        </p>

        <div className="mt-16 md:mt-20 grid md:grid-cols-3 gap-px bg-[color:var(--border)] border border-[color:var(--border)]">
          {cats.map((c, i) => (
            <article
              key={i}
              className="group bg-[color:var(--background)] p-8 md:p-10 flex flex-col relative transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-24px_rgba(31,77,68,0.45)]"
              data-reveal
            >
              <h3 className="font-serif text-[28px] md:text-[32px] leading-[1.15] tracking-[-0.01em]">
                {c.title}
              </h3>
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
              </div>
              <span className="pointer-events-none absolute left-0 bottom-0 h-[2px] w-0 bg-[color:var(--accent)] transition-all duration-300 group-hover:w-full" />
            </article>
          ))}
        </div>

        <a
          href="/cubaanalytics"
          className="group mt-px block bg-[#0E100C] text-[#ECE7DC] p-8 md:p-10 border border-[color:var(--border)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-24px_rgba(198,161,75,0.45)]"
          data-reveal
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#C6A14B]">
                Operating Company
              </p>
              <h3 className="mt-3 font-serif text-[28px] md:text-[32px] leading-[1.15] tracking-[-0.01em] text-[#ECE7DC]">
                CubaAnalytics
              </h3>
              <p className="mt-2 text-[17px] text-[#90917C] leading-[1.6] max-w-[60ch]">
                Advisory for the Cuban transition. Reported from the ground.
              </p>
            </div>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#C6A14B] group-hover:translate-x-1 transition-transform">
              Visit →
            </span>
          </div>
        </a>

        <p
          className="mt-10 text-[14px] italic text-[color:var(--muted-foreground)]"
          data-reveal
        >
          The full portfolio schedule is shared with qualified parties under inquiry.
        </p>
      </div>
    </section>
  );
}

function Figures() {
  const figs = [
    { n: "2M+", l: "Cuban diaspora in the U.S." },
    { n: "90 mi", l: "Florida to Havana" },
    { n: "1 of 1", l: "Per premium domain" },
    { n: "10 yrs+", l: "Operator experience behind the portfolio" },
  ];
  return (
    <section className="border-b border-[color:var(--border)] bg-[color:var(--accent)]">
      <div className="mx-auto max-w-[1240px] px-6 md:px-10 py-16 md:py-20">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-[#F6F3EC]/15">
          {figs.map((f, i) => (
            <div key={i} className="px-4 md:px-8 first:pl-0 py-4" data-reveal>
              <div
                className="font-serif text-[48px] md:text-[68px] leading-none tracking-[-0.02em]"
                style={{ color: "var(--brass)" }}
              >
                {f.n}
              </div>
              <div className="mt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-[#E8E3D5] max-w-[22ch]">
                {f.l}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Edge() {
  return (
    <section className="border-b border-[color:var(--border)]">
      <div className="mx-auto max-w-[1240px] px-6 md:px-10 py-24 md:py-32 grid md:grid-cols-[200px_1fr] gap-12">
        <div>
          <p className="eyebrow" data-reveal>
            The Edge
          </p>
        </div>
        <div className="measure" data-reveal>
          <h2 className="font-serif text-[36px] md:text-[52px] leading-[1.08] tracking-[-0.015em]">
            Built by an operator, not a speculator.
          </h2>
          <p className="mt-8 text-[19px] text-[color:var(--muted-foreground)] leading-[1.7]">
            This portfolio was assembled by a Miami-based operator with more than a decade inside
            the U.S.–Cuba corridor — in compliant travel operations, VIP arrival logistics, and the
            diaspora economy that links the two shores. The names were chosen from inside the
            market, by someone who knows exactly which doors a reopening Cuba will need first. That
            is the difference between a strategic position and a warehouse of guesses.
          </p>
        </div>
      </div>
    </section>
  );
}

function Approach() {
  const steps = [
    {
      n: "01",
      h: "Inquire.",
      body: "Tell us which category or asset interests you and the nature of your interest.",
    },
    {
      n: "02",
      h: "Evaluate.",
      body: "We share the relevant portfolio details and discuss structure — outright acquisition, long-term license, option, or partnership.",
    },
    {
      n: "03",
      h: "Transact.",
      body: "Clean transfer through a recognized escrow, fully documented and compliant.",
    },
  ];
  return (
    <section id="approach" className="border-b border-[color:var(--border)] bg-[color:var(--background-alt)]">
      <div className="mx-auto max-w-[1240px] px-6 md:px-10 py-24 md:py-32">
        <p className="eyebrow" data-reveal>
          Approach
        </p>
        <h2
          className="mt-6 font-serif text-[40px] md:text-[60px] leading-[1.05] tracking-[-0.015em]"
          data-reveal
        >
          How it works.
        </h2>
        <ol className="mt-16 grid md:grid-cols-3 gap-px bg-[color:var(--border)] border border-[color:var(--border)]">
          {steps.map((s) => (
            <li
              key={s.n}
              className="bg-[color:var(--background)] p-8 md:p-10"
              data-reveal
            >
              <h3 className="font-serif text-[26px] tracking-[-0.01em]">{s.h}</h3>
              <p className="mt-3 text-[17px] text-[color:var(--muted-foreground)] leading-[1.6]">
                {s.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Compliance() {
  return (
    <section className="border-b border-[color:var(--border)]">
      <div className="mx-auto max-w-[1240px] px-6 md:px-10 py-20 md:py-24 grid md:grid-cols-[200px_1fr] gap-12">
        <div>
          <p className="eyebrow" data-reveal>
            Compliance
          </p>
        </div>
        <p
          className="measure text-[18px] text-[color:var(--muted-foreground)] leading-[1.7]"
          data-reveal
        >
          Prado Strategies holds and transfers domain names — lawful assets under U.S.
          jurisdiction. The portfolio is held as a long-term position and is not engaged in any
          restricted Cuban transactions. All dealings are conducted in compliance with U.S. law.
        </p>
      </div>
    </section>
  );
}

function Inquire() {
  const [sent, setSent] = useState(false);
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = `Name: ${f.get("name")}%0AOrganization: ${f.get("org")}%0AEmail: ${f.get("email")}%0AArea of interest: ${f.get("area")}%0A%0A${f.get("message")}`;
    window.location.href = `mailto:contact@pradostrategies.com?subject=Portfolio%20Inquiry&body=${body}`;
    setSent(true);
  }
  const field =
    "w-full bg-transparent border-b border-[color:var(--border)] py-3 text-[16px] text-[color:var(--foreground)] focus:outline-none focus:border-[color:var(--accent)] transition-colors";
  const label = "font-mono text-[10px] uppercase tracking-[0.2em] text-[color:var(--muted-foreground)]";
  return (
    <section id="inquire" className="border-b border-[color:var(--border)] bg-[color:var(--background-alt)]">
      <div className="mx-auto max-w-[1240px] px-6 md:px-10 py-24 md:py-32 grid md:grid-cols-[1fr_1.2fr] gap-16">
        <div>
          <p className="eyebrow" data-reveal>
            Inquire
          </p>
          <h2
            className="mt-6 font-serif text-[40px] md:text-[56px] leading-[1.05] tracking-[-0.015em]"
            data-reveal
          >
            Begin a conversation.
          </h2>
          <p
            className="mt-8 measure text-[18px] text-[color:var(--muted-foreground)] leading-[1.7]"
            data-reveal
          >
            Acquisition, license, and partnership inquiries are received in confidence and answered
            personally.
          </p>
          <a
            href="mailto:contact@pradostrategies.com"
            className="mt-8 inline-block font-mono text-[13px] text-[color:var(--accent)] hover:opacity-80 transition-opacity"
            data-reveal
          >
            contact@pradostrategies.com
          </a>
        </div>
        <form onSubmit={onSubmit} className="space-y-8" data-reveal>
          <div className="grid sm:grid-cols-2 gap-8">
            <div>
              <label htmlFor="inquire-name" className={label}>Name</label>
              <input id="inquire-name" name="name" required className={field} />
            </div>
            <div>
              <label htmlFor="inquire-org" className={label}>Organization</label>
              <input id="inquire-org" name="org" className={field} />
            </div>
          </div>
          <div>
            <label htmlFor="inquire-email" className={label}>Email</label>
            <input id="inquire-email" name="email" type="email" required className={field} />
          </div>
          <div>
            <label htmlFor="inquire-area" className={label}>Area of interest</label>
            <select id="inquire-area" name="area" defaultValue="" className={field}>
              <option value="" disabled>Select…</option>
              <option>Airports & Gateways</option>
              <option>Private Aviation</option>
              <option>Maritime</option>
              <option>Full Portfolio</option>
              <option>Acquisition</option>
              <option>License / long-term lease</option>
              <option>Partnership</option>
            </select>
          </div>
          <div>
            <label htmlFor="inquire-message" className={label}>Message</label>
            <textarea id="inquire-message" name="message" rows={4} className={field} />
          </div>
          <button
            type="submit"
            className="inline-flex items-center bg-[color:var(--accent)] text-[color:var(--accent-foreground)] px-8 py-3.5 font-mono text-[11px] uppercase tracking-[0.18em] hover:opacity-90 transition-opacity"
          >
            {sent ? "Opening email…" : "Send inquiry"}
          </button>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer>
      <div className="mx-auto max-w-[1240px] px-6 md:px-10 py-14 grid md:grid-cols-3 gap-12 items-start">
        <div className="min-w-0">
          <img
            src="/__l5e/assets-v1/67a581c7-e40e-43d6-9182-e0d2a630fe2a/prado-logo-header-tight.png"
            alt="Prado Strategies"
            className="h-20 w-auto"
          />
          <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[color:var(--muted-foreground)]">
            © 2026 Prado Strategies · Miami, Florida
          </p>
        </div>
        <p className="italic text-[14px] text-[color:var(--muted-foreground)] min-w-0">
          A private holding company. All assets held in compliance with U.S. law.
        </p>
        <ul className="flex flex-wrap md:justify-end gap-x-6 gap-y-3 min-w-0">
          {[
            ["Opportunity", "#thesis"],
            ["Portfolio", "#portfolio"],
            ["Approach", "#approach"],
            ["Inquire", "#inquire"],
          ].map(([l, h]) => (
            <li key={h}>
              <a
                href={h}
                className="font-mono text-[10px] uppercase tracking-[0.2em] text-[color:var(--muted-foreground)] hover:text-[color:var(--accent)]"
              >
                {l}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}

function Index() {
  const ref = useReveal();
  return (
    <div ref={ref} className="min-h-screen bg-[color:var(--background)] text-[color:var(--foreground)]">
      <Nav />
      <main>
        <Hero />
        <Thesis />
        <Portfolio />
        <Figures />
        <Edge />
        <Approach />
        <Compliance />
        <Inquire />
      </main>
      <Footer />
    </div>
  );
}
