import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { getPublishedInsight } from "@/content/insights";
import { PageHeader, PageLayout } from "@/components/site-chrome";
import { pageHead } from "@/lib/seo";
export const Route = createFileRoute("/insights_/$slug")({
  loader: ({params}) => { const insight = getPublishedInsight(params.slug); if (!insight) throw notFound(); return insight; },
  head: ({loaderData}) => loaderData ? {
    ...pageHead(`${loaderData.title} | Prado Strategies`, loaderData.excerpt, `/insights/${loaderData.slug}`),
    meta: [
      ...pageHead(`${loaderData.title} | Prado Strategies`, loaderData.excerpt, `/insights/${loaderData.slug}`).meta,
      {property:"og:type",content:"article"},
      ...(loaderData.featuredImage?.startsWith("https://") ? [{property:"og:image",content:loaderData.featuredImage},{name:"twitter:image",content:loaderData.featuredImage}] : []),
    ],
  } : pageHead("Unavailable Insight | Prado Strategies", "This editorial topic is not available as a published article.", "/insights"),
  component: ArticlePage,
});
function ArticlePage() {
  const insight = Route.useLoaderData();
  return <PageLayout><PageHeader eyebrow={insight.category} title={insight.title} intro={insight.excerpt} /><article className="site-container py-12 md:py-16">{insight.publicationDate && <time dateTime={insight.publicationDate} className="text-sm text-muted-foreground">{insight.publicationDate}</time>}{insight.featuredImage && <img src={insight.featuredImage} alt={insight.title} className="mt-8 w-full max-w-[800px] object-cover" />}<div className="mt-8 measure space-y-6">{insight.content.map((paragraph,index) => <p key={index}>{paragraph}</p>)}</div><Link to="/insights" className="mt-10 inline-block text-accent underline">Back to Insights</Link></article></PageLayout>;
}
