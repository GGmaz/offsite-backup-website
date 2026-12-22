---
name: seo-audit
description: Assess technical SEO and indexability of ebackup.pro when investigating visibility, deployment or crawl issues.
---

Target Serbia and Serbian pages only for search research, recommendations and reporting. Check English routes only for technical integrity and language parity.

Use read-only checks. Distinguish live HTTP responses, exported files and Astro source. Skip builds and mutations. If production is unavailable, label local evidence.

1. Check HTTPS root, /en/, robots.txt and sitemap.xml. Record status, redirect destination, content type and indexing directives in headers and HTML. Check relevant host variants for consolidation. Robots access alone cannot establish index status.
2. Compare src/config/site.ts, src/layouts/SiteLayout.astro and src/pages/ endpoints with live output. Expect self canonicals and a reciprocal set on both pages and both sitemap entries mapping sr-Latn to /, en to /en/ and x-default to /. Validate each label and absolute URL together. Verify crawlable language links and meaningful rendered content.
3. Compare indexed and live URL Inspection evidence, selected canonical, sitemap processing and exclusions when available. Otherwise mark unknown. For speed complaints separate field Core Web Vitals from Lighthouse diagnostics.
4. Report confirmed blockers first with exact evidence and a retest. Use existing verify checks only for authorized implementation testing. The current Playwright alternate URL assertion alone cannot validate locale labels.

Consult [Google localized versions](https://developers.google.com/search/docs/specialty/international/localized-versions) and [URL Inspection](https://support.google.com/webmasters/answer/9012289).
