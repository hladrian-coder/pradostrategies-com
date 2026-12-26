import { Link } from "@tanstack/react-router";
import { assets, categories, getCategory, type CategoryId, type PortfolioAsset } from "@/content/portfolio";
import { site } from "@/content/site";
import { Button } from "@/components/ui/button";
import { CTASection, PageHeader, PageLayout } from "@/components/site-chrome";
export function PortfolioAssetCard({asset, categoryLink = true}: {asset: PortfolioAsset; categoryLink?: boolean}) {
  const category = getCategory(asset.category);
  return <article className="min-w-0 border border-border bg-background p-6 md:p-8 flex flex-col">
    <p className="font-mono text-[11px] uppercase text-muted-foreground">{category.title}</p>
    <h3 className="mt-4 font-mono text-[16px] md:text-[18px] text-accent [overflow-wrap:anywhere]">{asset.domain}</h3>
    <p className="mt-4 text-[17px] text-muted-foreground leading-relaxed flex-1">{asset.description}</p>
    {asset.tags && asset.tags.length > 0 && <p className="mt-4 text-sm text-muted-foreground">{asset.tags.join(" · ")}</p>}
    <p className="mt-4 text-sm text-muted-foreground">Pricing on request</p>
    {categoryLink && <Link to={category.path} className="mt-6 text-[14px] text-accent underline underline-offset-4">Explore {category.title} →</Link>}
  </article>;
}
export function AssetGrid({items, categoryLink = true}: {items: readonly PortfolioAsset[]; categoryLink?: boolean}) {
  return <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">{items.map((asset) => <PortfolioAssetCard key={asset.domain} asset={asset} categoryLink={categoryLink} />)}</div>;
}
export function PortfolioDisclaimer() {
  return <aside aria-label="Portfolio disclaimer" className="site-container py-6"><p className="text-[12px] leading-relaxed text-muted-foreground">{site.disclaimer}</p></aside>;
}
export function CategoryNavigation() {
  return <nav aria-label="Portfolio category navigation" className="border-b border-border"><ul className="site-container flex flex-wrap gap-x-6 gap-y-3 py-6"><li><Link to="/portfolio" activeOptions={{exact:true}} className="text-[14px] text-accent underline underline-offset-4">All Assets</Link></li>{categories.map((category) => <li key={category.id}><Link to={category.path} activeProps={{"aria-current":"page",className:"font-semibold underline"}} className="text-[14px] text-accent hover:underline underline-offset-4">{category.title}</Link></li>)}</ul></nav>;
}
export function PortfolioCategoryPage({categoryId, title, intro, domains}: {categoryId: CategoryId; title?: string; intro?: string; domains?: readonly string[]}) {
  const category = getCategory(categoryId);
  const items = assets.filter((asset) => asset.category === categoryId && (!domains || domains.includes(asset.domain)));
  return <PageLayout><PageHeader eyebrow="Portfolio" title={title ?? category.title} intro={intro ?? category.intro} /><CategoryNavigation /><PortfolioDisclaimer /><section className="border-b border-border"><div className="site-container py-12 md:py-16"><h2 className="font-serif text-[30px]">Digital Assets</h2><AssetGrid items={items} categoryLink={false} /><div className="mt-10 flex flex-wrap gap-6 items-center"><Button asChild><Link to="/contact">Inquire about this category</Link></Button><Link to="/portfolio" className="text-accent underline underline-offset-4">Back to the portfolio</Link></div><div className="mt-10 border-t border-border pt-6"><p className="text-sm text-muted-foreground">See also</p><ul className="mt-3 flex flex-wrap gap-x-6 gap-y-3">{categories.filter((item) => item.id !== categoryId).map((item) => <li key={item.id}><Link to={item.path} className="text-[14px] text-accent underline underline-offset-4">{item.title}</Link></li>)}<li><Link to="/investment-thesis" className="text-[14px] text-accent underline underline-offset-4">Investment Thesis</Link></li><li><Link to="/approach" className="text-[14px] text-accent underline underline-offset-4">How it works</Link></li></ul></div></div></section><CTASection /></PageLayout>;
}
