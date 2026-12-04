# AdSense content improvement plan

## Repository findings
Next.js 16 Pages Router, React 19; `pages/[[...slug]].js` statically renders tools and information pages. Dedicated dynamic routes generate exam, English size and Hindi pages. Metadata comes from src/seo.js, photo-size-seo.js, exam-seo.js and localized-seo.js through SeoHead. scripts/build-agent-assets.mjs generates the public sitemap before Next builds. Processing remains client-side; existing design components are retained.

## Phases and planned files
1. Consolidate size routes: next.config.mjs, src/routes.js, src/localized-seo.js, components/SeoHead.js, PhotoSizeLinks.js, useToolSettings.js, pages/resize-image/[slug].js, new src/size-editorial.js, sitemap generator. Keep two English sizes, redirect six with HTTP 301, noindex Hindi descendants and support preset queries.
2. Exam editorial model: src/data/exams.js, new exam scaffold data, components/ExamLanding.js, src/exam-seo.js. Preserve existing presets and source history; add explicit verification debt, five FAQs, visible source/date lines and noindexed unfinished scaffolds.
3. Guides: new src/data/guides.js, pages/guides/index.js and [slug].js, components/GuidePage.js, Header.js, Shared.js, ToolGuide.js, routes and sitemap metadata. Eight substantive articles, TOCs, related links and Article schema.
4. Tool content: src/tool-faqs.js, tool-guide-details.js, tool-guides.js and ToolGuide.js as needed. Audit actual formats/limits and server-rendered instructions; remove repeated generic answers.
5. Trust pages: ContentPages.js, site-content.js, Shared.js. Owner placeholders, processing details, terms, privacy disclosures, contact expectations and dated changelog.
6. Technical verification: PwaControls.js, SiteScripts.js, pages/_app.js, SeoHead.js, scripts/build-agent-assets.mjs, scripts/check-seo.mjs, public/ads.txt and tests. Per-route modification dates; built HTML SEO audit, build, unit and browser checks. Remove existing ad loader; leave one layout comment.

## Editorial constraints
Do not claim fresh verification from a pre-existing source link alone. Existing exam records say last checked 2026-11; retain that provenance and explicitly flag unsupported current-cycle claims. New scaffolds are noindex until reviewed. No fabricated requirements or owner facts. File limits must describe implemented validation (not apply a blanket 25 MB claim to PDFs if code differs).

## Owner placeholders
{{OWNER_NAME}}, {{CITY}}, {{YEAR_STARTED}}, {{RESPONSE_TIME}}, {{PUB_ID}}. Fill these before publication/reapplication. Verification dates for unfinished exam scaffolds remain explicitly unverified, not invented dates.

## Results and verification register
To be completed in each phase, including exact redirects/noindex routes, official-source TODOs and final audit output.

## Phase 1 completed
Six English size routes use HTTP 301 and query preset selection. Two retained pages have over 250 words each of distinct guidance. Hindi descendants are noindex, follow, removed from sitemap and hreflang.

### Redirect register (HTTP 301)
- /resize-image/2x4-5-cm -> /resize-image?preset=2x4-5-cm
- /resize-image/2-5x3-5-cm -> /resize-image?preset=2-5x3-5-cm
- /resize-image/5x5-cm -> /resize-image?preset=5x5-cm
- /resize-image/4x6-cm -> /resize-image?preset=4x6-cm
- /resize-image/3x4-cm -> /resize-image?preset=3x4-cm
- /resize-image/4-5x3-5-cm -> /resize-image?preset=4-5x3-5-cm

### Noindex register (200, no redirect)
- /hi/resize-image
- /hi/cm-to-pixels
- /hi/resize-image/3-5x4-5-cm
- /hi/resize-image/2x2-5-cm
- /hi/resize-image/2x4-5-cm
- /hi/resize-image/2-5x3-5-cm
- /hi/resize-image/5x5-cm
- /hi/resize-image/4x6-cm
- /hi/resize-image/3x4-cm
- /hi/resize-image/4-5x3-5-cm

### Size verification register
- TODO(verify): current Passport Seva uses of 3.5 × 4.5 cm and digital KB range — https://www.passportindia.gov.in/
- TODO(verify): current SSC forms accepting 2 × 2.5 cm and KB range — https://ssc.gov.in/
