# Architecture

- Keep portfolio categories and assets in typed, browser-safe content modules; shared views render them so additions do not require layout changes.
- Keep editorial concepts separate from published articles and gate article routes on publication status; drafts must never appear published or enter the sitemap.
- Use shared site navigation, footer, page layout, and metadata helpers across content routes; this keeps navigation and SEO consistent.
- Preserve legacy public URLs with factual category views or permanent redirects; this avoids breaking existing links.
- The contact flow validates input and opens an encoded email draft using the existing public contact address; it must never claim delivery without a connected delivery service.
- Keep the existing visual identity and asset pointers during structural work; visual redesign is a separate phase.