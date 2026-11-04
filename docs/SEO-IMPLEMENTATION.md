# NUOVX SEO and website implementation

Review date: 1 November 2026. This document records implementation and evidence separately. The final verification status is updated after the production build and crawl.

## Existing implementation audit

- Next.js App Router, React, TypeScript, Tailwind CSS and Framer Motion. The homepage hero is a Server Component; interactive sections and most existing pages use Client Components with server prerendering. Supabase provides submissions, announcements and admin authentication. GitHub main is connected to Vercel.
- The existing production domain redirects from `https://nuovx.com/` to `https://www.nuovx.com/`. The working public routes are `/`, `/about`, `/services`, `/careers`, and `/contact`; these are retained.
- The live homepage had NOUVX/NUOVX spelling inconsistencies, generic inherited metadata, no canonical link, wrong-domain contact emails, broken footer destinations and unsupported deployment/result claims. Local audit also found invalid-input handling gaps, admin fetch errors hidden as empty results, and a graph animation loop without cancellation.
- The live footer destinations `/security`, `/reliability`, `/privacy`, and `/terms` were checked in the browser and already display 404. Removed broken navigation rather than inventing legal documents or redirecting unrelated missing pages to the homepage.
- The supplied `settings.doc` is an HTML export of the original settings table. It establishes NUOVX, the original homepage title and description, `info@nuovx.com`, and Jaipur, Rajasthan, India. Its phone is a placeholder; social profile fields and Analytics ID are empty. On 4 November 2026, the owner supplied +91 95096 98089 directly. The contact page, homepage contact section, footer and Organization schema use that number from shared site settings. No placeholder phone, fabricated profile, or tracking ID is published.
- The export does not contain an old URL inventory, Search Console records, historical traffic, or evidence for claimed customer results. Older PHP URLs, if indexed, require a separate verified URL mapping; none have been guessed.

## SEO implementation

- Restored the original homepage title and description from the settings export; standardized NUOVX spelling and owner-supplied contact information.
- Unique titles, descriptions, canonicals, Open Graph and X/Twitter metadata for all eleven public pages. Share image and existing logo assets are retained or generated from the site's visual language.
- Canonicals use the existing final HTTPS hostname, including self-references for service pages. Trailing slash behavior is explicitly consistent. No working public URL is removed or renamed.
- Added semantic breadcrumbs, contextual service links, six server-rendered service pages, XML sitemap, robots.txt, and a branded 404 page. Sitemap lists only the eleven public canonical pages, without invented modification dates.
- Admin pages carry noindex/nofollow metadata and HTTP headers; private API responses use no-store. Public content remains indexable. Authentication remains required for admin data.

## AEO and GEO implementation

- The approved company description appears in the homepage introduction, About, Services, footer and Organization schema.
- Service content answers what each technology does, potential applications, technical scope and implementation considerations. Existing company explanation cards use direct answers rather than an artificial SEO-only FAQ.
- Six approved areas have stable entities and contextual relationships: Artificial Intelligence, Computer Vision, Machine Learning, NLP, Robotics and Cloud MLOps.
- Replaced unsupported founding dates, customer metrics, certifications, fleet counts and guarantees with engineering descriptions. Application patterns are explicitly illustrative; the dashboard uses demonstration data. No invented clients, reviews or ratings.
- Optional `/llms.txt` provides a concise overview and canonical links. It is not a ranking factor claim or a guarantee of AI citation.

## Structured data

- Organization: name, official URL, approved description, existing logo, six technical areas, owner-provided email and phone, and city/region/country. The telephone uses the international form `+919509698089`, matching the visible click-to-call links. No street address, founding date, ratings or unsupported social profiles.
- WebSite and WebPage: stable identifiers, canonical URLs, publisher and language relationships.
- BreadcrumbList: visible breadcrumb hierarchy on inner public pages.
- Service: each dedicated service page references the same Organization provider.
- JSON-LD uses native script tags and escapes `<` during serialization. Content and schema describe the same services.

## Pages optimized

Existing: `/`, `/about`, `/services`, `/careers`, `/contact`.

Additions: `/services/artificial-intelligence`, `/services/computer-vision`, `/services/machine-learning`, `/services/natural-language-processing`, `/services/robotics`, `/services/cloud-mlops`.

Legacy service anchors remain available on `/services`: `ai-infrastructure`, `computer-vision`, `robotics`, `cloud-infrastructure`, `data-engineering`, and `operations`. Existing homepage section anchors remain intact.

## Performance and usability

- Responsive Next Image delivery with a preloaded hero image and explicit image dimensions; optimized self-hosted fonts with swap behavior. Removed redundant Google font connection hints.
- Removed the Three.js module from the lightweight metric counter's import chain. Retained the original WebGL source for potential reuse.
- Cancelled graph animation frames on cleanup; pause drawing offscreen, in hidden tabs, for reduced motion, and when the user pauses. Cancel counter animation frames on unmount.
- Kept interactive tabs, architecture controls, graph controls, responsive navigation and the requested enterprise hero. Added keyboard support, skip navigation, focus indicators, accessible labels and a native career application dialog.
- New service content is server-rendered and statically generated. No-JavaScript fallback keeps animated text visible.
- Updated Next.js and matching ESLint configuration to 16.4.3 and updated the vulnerable transitive zod dependency. npm audit reported zero vulnerabilities after installation; this is a point-in-time dependency check, not an overall security guarantee.

## Additional functionality

Form APIs validate JSON type, request size, email, lengths and URLs; reject invalid requests before database inserts and avoid returning submitted personal data. Admin mutations whitelist fields and validate IDs/statuses/dates. CSV exports escape cells and neutralize spreadsheet formula prefixes. Admin collections show loading errors and retry controls. Announcements support banner, section and accessible popup placements with safe destinations and dismissal persistence.

## Validation evidence and remaining checks

- Integration preparation, 4 November 2026: social profiles are configurable with validated owner URLs; GA4 uses explicit visitor consent and manual public-page views; contact, career and newsletter forms support server-verified reCAPTCHA v3. The original SEO keywords and visible company tagline are reconciled with the settings export. The owner selected preparation first; no social account, Analytics property or reCAPTCHA credentials have been created. Activation instructions are in `docs/INTEGRATION-SETUP.md` and the local Word-compatible settings export.
- Integration verification, 4 November 2026: all 17 unit tests passed. Browser tests with intercepted Google scripts and simulated credentials verified acceptance, rejection, persistence and withdrawal of analytics consent, exclusion of admin login, social footer/schema mapping, fresh action-specific tokens on all three forms, and a server-side 403 for a missing token. The unconfigured production build loaded no integration scripts. Simulated successful submissions were intercepted and did not write database records. The settings export's three pages were visually inspected. Real account activation and successful authenticated admin operations remain unverified.
- Current local verification, 4 November 2026: all 12 validation/CSV tests, lint with zero warnings, TypeScript and the production build passed. The production-server crawler passed all eleven public pages and 328 internal links, sitemap/robots/llms checks, 404/308 responses, invalid form requests and unauthenticated admin access checks. This supersedes the earlier incomplete local build status recorded below.
- Phone verification, 4 November 2026: headless Chromium checked the homepage and contact page at 1440px and 390px widths. Both contact and footer links use `tel:+919509698089`, are keyboard-focusable and fit the viewport; Organization JSON-LD contains the same number. No browser errors, failed local requests or horizontal overflow were detected. This records local behavior before deployment; authenticated admin operations have not been exercised.
- Twelve validation/CSV tests passed before the final company-settings reconciliation.
- An initial production compile succeeded, then type checking found a missing Link import and a campaign enum inference error. Both source errors were corrected; this is not equivalent to a final build pass.
- Final build/lint briefly stopped because automatic approval review hit an account usage limit. Verification is being resumed after the account status reported ordinary usage allowed.
- `scripts/verify-site.mjs` checks unique metadata, H1 count, canonical host, graph shape/JSON parsing, internal links/anchors, image alt presence, sitemap/robots/llms, 404/308 behavior, invalid form requests and unauthenticated admin access. It never inserts valid production submissions.
- Production crawl, responsive preview, console inspection and deployment confirmation remain pending until their evidence is recorded below. Schema syntax checks do not replace Google's Rich Results Test or Schema.org validation.
- Actual LCP/INP/CLS field values, Google indexing and AI citations require external measurement. No performance score or ranking improvement is claimed without measurement.
- Confirm existing recruitment roles and arrangements before advertising specific availability. Existing schema grants admin data access to authenticated Supabase users; keep public signup disabled and provision administrators deliberately. No unrequested auth-role migration was performed.

## Files and responsibilities

- `src/lib/site.ts`, `seo.ts`, `services.ts`: company identity, metadata/schema and service content.
- `src/app/layout.tsx`, page/layout files, `services/[slug]/page.tsx`: rendered content and page metadata.
- `src/app/sitemap.ts`, `robots.ts`, `llms.txt/route.ts`, `not-found.tsx`, `opengraph-image.tsx`, `icon.svg`: discovery and fallback resources.
- `src/components/seo/*`, `navigation/*`, hero and existing section components: integrated content, navigation and presentation.
- `src/lib/validation.ts`, `api.ts`, `csv.ts`, `useAdminCollection.ts`, API/admin components: request handling and admin usability.
- `src/proxy.ts`, `next.config.ts`, Supabase helpers: routing/auth boundaries and response behavior.
- `tests/*`, `scripts/verify-site.mjs`, `.github/workflows/ci.yml`: unit tests, crawl checks and build automation.
- `package.json`, `package-lock.json`, `.gitignore`, `README.md`: dependencies, commands and handoff. Existing project reports and private environment files are not published by this change.

## Search Console and launch follow-up

1. Use the existing Search Console property. Verify the domain property if needed, retaining any existing DNS verification records. No Change of Address request is needed for this same-domain, same-URL update.
2. After deployment, submit `https://www.nuovx.com/sitemap.xml`; inspect the homepage and one service page with live URL inspection. Compare declared and Google-selected canonicals.
3. Export historical indexed pages and top landing pages. If old PHP paths exist, map each to a genuinely equivalent page with a permanent redirect. Do not redirect all missing pages to the homepage.
4. Run Rich Results Test and Schema.org Validator. Organization/Service markup does not promise a rich result.
5. Review Page Indexing, Crawl Stats, HTTPS, mobile Core Web Vitals and performance reports. Compare clicks/impressions and queries over suitable before/after periods; recrawling may take time.
6. Use PageSpeed Insights and field data for LCP, INP and CLS. An empty Analytics ID is left empty; integrate analytics only with the owner's real property and consent requirements.

Official references: [Google canonical guidance](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls), [Google site-move guidance](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes), [AI features and websites](https://developers.google.com/search/docs/appearance/ai-features), [structured data introduction](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data).

Google crawling, indexing, ranking and AI citations are not guaranteed.
