export interface Insight {
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  content: readonly string[];
  status: "concept" | "draft" | "published";
  publicationDate?: string;
  featuredImage?: string;
}
export const insights: readonly Insight[] = [
  { title: "The Future of Private Aviation in Cuba", slug: "future-private-aviation-cuba", category: "Aviation", excerpt: "An editorial concept exploring executive aviation, airport-adjacent services and digital positioning.", content: [], status: "concept" },
  { title: "Cuba's Maritime Infrastructure and Marina Development", slug: "maritime-infrastructure-marina-development", category: "Maritime", excerpt: "An editorial concept exploring marina infrastructure, yacht services and coastal commercial themes.", content: [], status: "concept" },
  { title: "Cuba's Geographic Position and Commercial Connectivity", slug: "geographic-position-commercial-connectivity", category: "Connectivity", excerpt: "An editorial concept exploring geographic specificity and commercial connectivity.", content: [], status: "concept" },
  { title: "Digital Assets and Emerging Markets", slug: "digital-assets-emerging-markets", category: "Digital Assets", excerpt: "An editorial concept exploring digital identity and commercial utility in evolving markets.", content: [], status: "concept" },
  { title: "The Potential Evolution of Cuba's Commercial Infrastructure", slug: "evolution-commercial-infrastructure", category: "Infrastructure", excerpt: "An editorial concept exploring infrastructure and long-term commercial positioning without predicting outcomes.", content: [], status: "concept" },
];
export function isPublished(insight: Insight) {
  return insight.status === "published" && Boolean(insight.publicationDate) && insight.content.length > 0;
}
export function getPublishedInsight(slug: string) { return insights.find((item) => item.slug === slug && isPublished(item)); }
