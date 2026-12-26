import { Link } from "@tanstack/react-router";
import { isPublished, type Insight } from "@/content/insights";
function formatDate(iso: string) {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day)).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
}
export function InsightPreview({insight}: {insight: Insight}) {
  const published = isPublished(insight);
  return <article className="border-t border-border pt-6 min-w-0"><p className="font-mono text-[11px] uppercase text-muted-foreground">{insight.category}{!published && " · Editorial concept · Unpublished"}</p><h3 className="mt-4 font-serif text-[26px] leading-tight">{published ? <Link to="/insights/$slug" params={{slug: insight.slug}} className="hover:text-accent">{insight.title}</Link> : insight.title}</h3><p className="mt-4 text-[17px] text-muted-foreground leading-relaxed">{insight.excerpt}</p>{published && insight.publicationDate && <time className="mt-4 block text-sm text-muted-foreground" dateTime={insight.publicationDate}>{formatDate(insight.publicationDate)}</time>}</article>;
}
