import { site } from "@/content/site";
export function pageHead(title: string, description: string, path: string, jsonLd?: Readonly<Record<string, unknown>> | readonly Readonly<Record<string, unknown>>[]) {
  const url = `${site.origin}${path}`;
  const entries = jsonLd === undefined ? [] : Array.isArray(jsonLd) ? jsonLd : [jsonLd];
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: entries.map((entry) => ({ type: "application/ld+json", children: JSON.stringify(entry) })),
  };
}
/** Minimal ItemList JSON-LD, e.g. for a category page's list of assets. */
export function itemListJsonLd(items: readonly { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: items.map((item, index) => ({ "@type": "ListItem", position: index + 1, name: item.name, url: item.url })),
  };
}
/** Minimal BreadcrumbList JSON-LD for a page's position within site navigation. */
export function breadcrumbJsonLd(items: readonly { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${site.origin}${item.path}`,
    })),
  };
}
