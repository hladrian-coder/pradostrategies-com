import { site, principles, strategicInquiry } from "@/content/site";
import { categories, assets, featuredAssets, assetsInCategory, getCategory, type CategoryId, type PortfolioAsset } from "@/content/portfolio";
import { insights, isPublished } from "@/content/insights";

const NAV: readonly [string, string][] = [
  ["Home", "/"],
  ["Portfolio", "/portfolio"],
  ["Investment Thesis", "/investment-thesis"],
  ["Insights", "/insights"],
  ["About", "/about"],
  ["Contact", "/contact"],
];

function navSection(): string {
  return `## Pages\n\n${NAV.map(([label, path]) => `- [${label}](${site.origin}${path})`).join("\n")}`;
}

function contactSection(): string {
  return `## Contact\n\n- Email: [${site.email}](mailto:${site.email})\n- Location: Miami, Florida`;
}

function assetList(items: readonly PortfolioAsset[]): string {
  return items.map((a) => `- **${a.domain}** — ${a.description}`).join("\n");
}

function footer(): string {
  return site.footerDisclaimer.join("\n\n");
}

function page(title: string, intro: string, ...sections: string[]): string {
  return [`# ${title}`, "", `> ${intro}`, "", ...sections, "", navSection(), "", "---", "", footer()].join("\n");
}

function home(): string {
  return page(
    site.name,
    site.description,
    "## Where We Focus",
    "",
    categories
      .filter((c) => c.id !== "corporate-brand")
      .map((c) => `- **[${c.title}](${site.origin}${c.path})** — ${c.intro}`)
      .join("\n"),
    "",
    "## Selected Digital Assets",
    "",
    assetList(featuredAssets),
    "",
    "## Investment Philosophy",
    "",
    principles.map((p) => `- **${p.title}** — ${p.body}`).join("\n"),
    "",
    "## The Portfolio",
    "",
    categories.map((c) => `- [${c.title}](${site.origin}${c.path})`).join("\n"),
    "",
    contactSection(),
  );
}

function portfolioIndex(): string {
  return page(
    "Portfolio | Prado Strategies",
    "Prado Strategies maintains a focused portfolio of digital assets organized around selected commercial sectors.",
    ...categories.flatMap((category) => [`## ${category.title}`, "", category.intro, "", assetList(assetsInCategory(category.id)), ""]),
  );
}

function portfolioCategory(categoryId: CategoryId, overrideTitle?: string, overrideIntro?: string, domains?: readonly string[]): () => string {
  return () => {
    const category = getCategory(categoryId);
    const items = assets.filter((asset) => asset.category === categoryId && (!domains || domains.includes(asset.domain)));
    return page(`${overrideTitle ?? category.title} | Prado Strategies`, overrideIntro ?? category.intro, "## Digital Assets", "", assetList(items));
  };
}

function about(): string {
  return page(
    "About Prado Strategies",
    "A privately held digital asset holding company focused on sector relevance, commercial utility and long-term positioning around Cuba.",
    "Prado Strategies is a privately held digital asset holding company focused on strategically selected domains connected to Cuba's evolving commercial landscape.",
    "",
    "Our portfolio reflects an interest in sectors where geographic positioning, infrastructure, commercial activity and digital identity may intersect.",
    "",
    "We approach digital asset acquisition with a long-term perspective, focusing on sector relevance, commercial utility and potential strategic applications.",
  );
}

function contact(): string {
  return page("Strategic Inquiries | Prado Strategies", strategicInquiry, contactSection());
}

function approach(): string {
  return page(
    "How It Works | Prado Strategies",
    "Discuss selected digital assets, acquisitions, long-term licensing and strategic partnerships with Prado Strategies.",
    "1. **Inquire** — Tell us which category or asset interests you and the nature of your interest.",
    "2. **Evaluate** — Discuss relevant portfolio details and potential structures, including outright acquisition, long-term license, option or partnership.",
    "3. **Agree on next steps** — Any proposed arrangement is subject to mutual agreement, documentation and applicable legal requirements.",
  );
}

function investmentThesis(): string {
  const sections = [
    { title: "Geographic Positioning", body: "Location-oriented digital assets connect a digital identity with a specific place. Geographic positioning does not establish ownership of, or affiliation with, a location or its infrastructure." },
    { title: "Aviation & Connectivity", body: "Aviation-related commercial services, executive travel, connectivity and airport-adjacent services provide identifiable categories for digital positioning." },
    { title: "Maritime & Coastal Infrastructure", body: "Marinas, yacht services, provisioning and coastal commercial services are distinct maritime categories." },
    { title: "Experiences & Travel", body: "Specialized experiences, destination services and niche travel concepts can benefit from clear digital identities." },
    { title: "Business Intelligence", body: "Research, data, analytics and business information services can help businesses evaluate evolving markets." },
    { title: "Long-Term Digital Asset Strategy", body: "We evaluate assets through sector relevance, commercial utility, geographic positioning and a long-term perspective." },
  ];
  return page(
    "Investment Thesis | Prado Strategies",
    "A sector-focused, long-term approach to digital asset selection, geographic positioning and commercial utility in Cuba's evolving landscape.",
    ...sections.map((s) => `## ${s.title}\n\n${s.body}`),
  );
}

function insightsIndex(): string {
  const published = insights.filter(isPublished);
  const body =
    published.length > 0
      ? published.map((i) => `- [${i.title}](${site.origin}/insights/${i.slug}) — ${i.excerpt}`).join("\n")
      : "No insights are published yet. The items below are unpublished editorial concepts, not published research.";
  return page("Insights | Prado Strategies", "Exploring the industries, infrastructure and commercial themes that may shape Cuba's future economy.", body);
}

function terms(): string {
  return page(
    "Terms of Use | Prado Strategies",
    "Terms governing use of the Prado Strategies website and the digital asset portfolio it describes.",
    "This website describes a privately held portfolio of digital assets for informational purposes only. It is not an offer to sell, or a solicitation of an offer to buy, any asset, security or interest, and nothing here is investment, legal or tax advice.",
    "",
    "See the full terms at the website for intellectual property, warranty, liability and governing-law provisions.",
  );
}

const MARKDOWN_PAGES: Record<string, () => string> = {
  "/": home,
  "/terms": terms,
  "/portfolio": portfolioIndex,
  "/portfolio/aviation": portfolioCategory("aviation"),
  "/portfolio/maritime": portfolioCategory("maritime"),
  "/portfolio/experiences-travel": portfolioCategory("experiences-travel"),
  "/portfolio/intelligence": portfolioCategory("intelligence"),
  "/portfolio/corporate-brand": portfolioCategory("corporate-brand"),
  "/portfolio/airports": portfolioCategory(
    "aviation",
    "Airports & Gateways",
    "Digital assets associated with Havana, Varadero and airport-related commercial positioning.",
    ["havanaprivateterminal.com", "varaderointernationalairport.com", "havanainternationalairport.com"],
  ),
  "/portfolio/private-aviation": portfolioCategory(
    "aviation",
    "Private Aviation",
    "Digital assets positioned around private aviation, executive travel and aviation-related service concepts.",
    ["havanaprivateterminal.com", "havanajetcenter.com", "cubajetcenter.com", "havanaprivatejet.com", "cubaprivatejet.com"],
  ),
  "/about": about,
  "/contact": contact,
  "/approach": approach,
  "/investment-thesis": investmentThesis,
  "/insights": insightsIndex,
};

/** Returns the Markdown representation of a page, or undefined when the path has none. */
export function renderMarkdownForPath(pathname: string): string | undefined {
  return MARKDOWN_PAGES[pathname]?.();
}
