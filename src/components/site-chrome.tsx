const LOGO =
  "/__l5e/assets-v1/67a581c7-e40e-43d6-9182-e0d2a630fe2a/prado-logo-header-tight.png";

const NAV_LINKS: readonly [string, string][] = [
  ["Opportunity", "/#thesis"],
  ["Portfolio", "/portfolio"],
  ["Approach", "/approach"],
  ["Advisory", "/cubaanalytics"],
];

export function SiteNav({ homeAnchors = false }: { homeAnchors?: boolean }) {
  const links: readonly [string, string][] = homeAnchors
    ? [
        ["Opportunity", "#thesis"],
        ["Portfolio", "/portfolio"],
        ["Approach", "/approach"],
        ["Advisory", "/cubaanalytics"],
      ]
    : NAV_LINKS;
  const inquire = homeAnchors ? "#inquire" : "/#inquire";
  return (
    <header className="sticky top-0 z-50 bg-[color:var(--background)]/80 backdrop-blur-xl border-b border-[color:var(--border)]">
      <nav className="mx-auto max-w-[1180px] px-4 sm:px-6 md:px-10 h-20 flex items-center justify-between gap-4">
        <a href="/" className="flex items-center min-w-0">
          <img src={LOGO} alt="Prado Strategies" className="h-14 md:h-16 w-auto brightness-0 invert opacity-90" />
        </a>
        <ul className="hidden md:flex items-center gap-8">
          {links.map(([label, href]) => (
            <li key={href}>
              <a
                href={href}
                className="font-mono text-[10px] uppercase tracking-[0.18em] text-[color:var(--muted-foreground)] hover:text-[color:var(--foreground)] transition-colors"
              >
                {label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={inquire}
              className="font-mono text-[10px] uppercase tracking-[0.18em] px-4 py-2 border border-[color:var(--accent)]/60 text-[color:var(--accent)] hover:bg-[color:var(--accent)] hover:text-[color:var(--accent-foreground)] transition-colors rounded-md"
            >
              Inquire
            </a>
          </li>
        </ul>
        <a
          href={inquire}
          className="md:hidden font-mono text-[10px] uppercase tracking-[0.18em] px-3 py-2 border border-[color:var(--accent)]/60 text-[color:var(--accent)] rounded-md"
        >
          Inquire
        </a>
      </nav>
    </header>
  );
}

export const SOCIALS: readonly [string, string][] = [
  ["LinkedIn", "https://www.linkedin.com/company/pradostrategies"],
  ["X", "https://x.com/pradostrategies"],
  ["Instagram", "https://www.instagram.com/pradostrategies"],
];

export function SiteFooter({ homeAnchors = false }: { homeAnchors?: boolean }) {
  const links: readonly [string, string][] = [
    ["Opportunity", homeAnchors ? "#thesis" : "/#thesis"],
    ["Portfolio", "/portfolio"],
    ["Airports & Gateways", "/portfolio/airports"],
    ["Private Aviation", "/portfolio/private-aviation"],
    ["Maritime & Coastal", "/portfolio/maritime"],
    ["Approach", "/approach"],
    ["Advisory", "/cubaanalytics"],
    ["Inquire", homeAnchors ? "#inquire" : "/#inquire"],
  ];
  return (
    <footer className="bg-[color:var(--background)] border-t border-[color:var(--border)]">
      <div className="mx-auto max-w-[1180px] px-6 md:px-10 py-16 grid md:grid-cols-3 gap-12 items-start">
        <div className="min-w-0">
          <img src={LOGO} alt="Prado Strategies" className="h-16 w-auto brightness-0 invert opacity-90" />
          <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[color:var(--muted-foreground)]">
            © 2026 Prado Strategies · Miami, Florida
          </p>
        </div>
        <div className="min-w-0">
          <p className="italic text-[14px] text-[color:var(--muted-foreground)]">
            A private holding company. All assets held in compliance with U.S. law.
          </p>
          <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
            {SOCIALS.map(([l, h]) => (
              <li key={h}>
                <a
                  href={h}
                  rel="me noopener noreferrer"
                  target="_blank"
                  className="font-mono text-[10px] uppercase tracking-[0.2em] text-[color:var(--muted-foreground)] hover:text-[color:var(--accent)]"
                >
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <ul className="flex flex-wrap md:justify-end gap-x-6 gap-y-3 min-w-0">
          {links.map(([l, h]) => (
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

export function PageHeader({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-[color:var(--border)] bg-[color:var(--background-alt)] template-grid">
      <div className="absolute inset-0 light-field pointer-events-none" />
      <div className="relative mx-auto max-w-[1180px] px-6 md:px-10 py-24 md:py-32">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-6 font-serif text-[40px] md:text-[64px] leading-[1.04] tracking-[-0.015em] max-w-[20ch]">
          {title}
        </h1>
        {intro ? (
          <p className="mt-8 measure text-[19px] text-[color:var(--muted-foreground)] leading-[1.7]">
            {intro}
          </p>
        ) : null}
      </div>
    </section>
  );
}
