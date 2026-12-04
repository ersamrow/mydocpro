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

## Phase 2 completed
Extended the existing data-driven model rather than replacing working exam tools. All six original records retain their functional presets and historical November verification month. Every numeric claim is marked for current-notice verification; table requirements carry a visible verification marker. Added aliases for the requested editorial fields, visible source/date provenance, and eight noindexed scaffolds with null numeric values and no guessed exam presets. Existing FAQ and breadcrumb schema are retained.

### New noindex URLs (200; no redirect)
/exam-photo/cuet-ug, /exam-photo/gate, /exam-photo/nda, /exam-photo/ctet, /exam-photo/sbi-po, /exam-photo/passport, /exam-photo/pan-card, /exam-photo/mpsc.

### Exam verification register
For each source below, TODO(verify): current cycle/notice, document types, formats, all minimum/maximum KB values, dimensions, physical sizes, dates, background and framing rules, signatures/impressions, live capture, and actual verification date. Existing source links are not proof of a fresh review. The full per-record markers are rendered from src/data/exams.js and exam-scaffolds.js; do not remove until evidence is checked.
- NEET UG: TODO(verify): recheck every numeric requirement and cycle-specific rule against the current official notice — https://neet.nta.nic.in
- JEE Main: TODO(verify): recheck every numeric requirement and cycle-specific rule against the current official notice — https://jeemain.nta.nic.in
- UPSC: TODO(verify): recheck every numeric requirement and cycle-specific rule against the current official notice — https://upsconline.nic.in
- SSC: TODO(verify): recheck every numeric requirement and cycle-specific rule against the current official notice — https://ssc.gov.in
- IBPS: TODO(verify): recheck every numeric requirement and cycle-specific rule against the current official notice — https://www.ibps.in
- RRB NTPC: TODO(verify): recheck every numeric requirement and cycle-specific rule against the current official notice — https://www.rrbapply.gov.in
- CUET UG: TODO(verify): current CUET UG notice, document types, formats, minimum/maximum KB, dimensions, background, capture and signature rules — https://cuet.nta.nic.in/
- GATE: TODO(verify): current GATE notice, document types, formats, minimum/maximum KB, dimensions, background, capture and signature rules — https://gate2026.iitg.ac.in/
- NDA: TODO(verify): current NDA notice, document types, formats, minimum/maximum KB, dimensions, background, capture and signature rules — https://upsc.gov.in/
- CTET: TODO(verify): current CTET notice, document types, formats, minimum/maximum KB, dimensions, background, capture and signature rules — https://ctet.nic.in/
- SBI PO: TODO(verify): current SBI PO notice, document types, formats, minimum/maximum KB, dimensions, background, capture and signature rules — https://sbi.co.in/web/careers
- Passport Seva: TODO(verify): current Passport Seva notice, document types, formats, minimum/maximum KB, dimensions, background, capture and signature rules — https://www.passportindia.gov.in/
- PAN card: TODO(verify): current PAN card notice, document types, formats, minimum/maximum KB, dimensions, background, capture and signature rules — https://www.incometax.gov.in/
- Maharashtra PSC: TODO(verify): current Maharashtra PSC notice, document types, formats, minimum/maximum KB, dimensions, background, capture and signature rules — https://mpsc.gov.in/

## Phase 3 completed
Added eight static articles and a guide index, with original practical explanations, TOCs, owner/date fields, Article and breadcrumb JSON-LD, tool and exam links. Main navigation and footer now include Guides. Tool guidance links to 1–3 relevant articles. Guide publication/updated date is 2026-12-04 (this content change).

### Guide verification register
- /guides/exam-photo-rejected: TODO(verify): current NEET and JEE capture, framing and text-strip rules — https://neet.nta.nic.in/ and https://jeemain.nta.nic.in/ . For an unexplained rejection, use the official help channel and quote the error without sharing your credentials.
- /guides/photo-under-20kb-50kb: TODO(verify): current SSC and IBPS document-specific upload ranges — https://ssc.gov.in/ and https://www.ibps.in/ . If the rules conflict, ask the receiving organisation rather than silently changing required dimensions.
- /guides/photo-vs-signature: TODO(verify): current UPSC and IBPS pen-colour, handwriting, live-photo and document-specific size requirements — https://upsc.gov.in/ and https://www.ibps.in/ . Acceptance remains the receiving organisation’s decision; a local format check cannot establish that the handwriting belongs to the applicant or that a portrait satisfies every visual rule.
- /guides/dpi-pixels-cm: TODO(verify): whether the current NEET notice specifies physical dimensions, pixels or density for each attachment — https://neet.nta.nic.in/ . Keep the original camera image and the final export separate so that a later requirement change does not force you to enlarge an already reduced copy.
- /guides/scan-signature-phone: TODO(verify): current RRB NTPC and UPSC signature ink, handwriting, dimensions and KB rules — https://rrb.indianrailways.gov.in/ and https://upsc.gov.in/ . This workflow prepares a scanned signature image. It does not create a cryptographic digital signature or guarantee that a particular office will accept the document.
- /guides/pdf-government-size-limits: TODO(verify): current RRB certificate attachment type and size limits — https://rrb.indianrailways.gov.in/ . Other government portals can use entirely different limits and document categories.
- /guides/passport-photo-india: TODO(verify): current Passport Seva dimensions, background, head framing and photo capture arrangements for the relevant service and applicant category — https://www.passportindia.gov.in/ . Do not treat a printing preset as evidence of official acceptance.
- /guides/white-application-background: TODO(verify): current NEET and JEE restrictions on background replacement and digital alteration — https://neet.nta.nic.in/ and https://jeemain.nta.nic.in/ . If the instructions require a fresh camera photo or prohibit the edit you need, retake the photograph against a suitable wall. Keep an untouched original so you can compare the result or return to the source.

## Phase 4 completed
Audited all 21 tools: each has 3–5 specific steps (resize uses its dedicated guide) and 3–5 tool FAQs. Fixed missing server-rendered FAQ sections on the dedicated scan/sign pages; added concise tool-specific input/quality limitations and related guides. Corrected the signature guide’s threshold direction against implementation and removed the unsupported legal-equivalence claim for placed PDF signatures. Image limits are 25 MB; general PDF limits are 100 MB/300 pages, not an invented universal 25 MB restriction. Existing processing code is unchanged.

## Phase 5 completed
Rewrote About with visible owner/location/start-year placeholders and technical browser-processing details. Added Terms and footer/sidebar links. Privacy now describes actual analytics, cookies, future AdSense use and Google Ads Settings, with 4 December 2026 update date. Contact keeps the working form, adds plain-text email and an honest {{RESPONSE_TIME}} placeholder instead of inventing a support commitment. Updates records this release as dated changes.

Privacy advertising disclosure reference: https://support.google.com/adsense/answer/1348695?hl=en (reviewed 2026-12-04). Owner must fill {{OWNER_NAME}}, {{CITY}}, {{YEAR_STARTED}}, {{RESPONSE_TIME}} and {{PUB_ID}} before reapplying. No owner/address facts were invented; existing organisation metadata is reviewed in phase 6.

## Complete rendered verification register
Generated from current editorial records; repeated aliases are deduplicated. Numeric values below are existing presets to verify, not newly established official requirements.

- Prepare the three scanned images for the 2026 form. NTA also takes a separate live photograph during registration. TODO(verify): recheck every numeric requirement and cycle-specific rule against the current official notice — https://neet.nta.nic.in
- Use your own recent photo taken on or after 1 January 2026, against white. TODO(verify): recheck every numeric requirement and cycle-specific rule against the current official notice — https://neet.nta.nic.in
- Your face should fill about 80% of the frame, with both ears visible and your mask removed. TODO(verify): recheck every numeric requirement and cycle-specific rule against the current official notice — https://neet.nta.nic.in
- TODO(verify): recheck every numeric requirement and cycle-specific rule against the current official notice — https://neet.nta.nic.in
- Safe export range. The general checklist gives 10–200 KB and the detailed impression instructions give 50–300 KB. TODO(verify): recheck every numeric requirement and cycle-specific rule against the current official notice — https://neet.nta.nic.in
- The 2026 checklist asks for a JPG from 10 to 200 KB. Use a recent white-background portrait with the ears visible. TODO(verify): recheck every numeric requirement and cycle-specific rule against the current official notice — https://neet.nta.nic.in
- The upload checklist and the detailed impression instructions in the 2026 bulletin give different ranges. A 50–200 KB JPG fits both. Check the limits shown beside your upload field. TODO(verify): recheck every numeric requirement and cycle-specific rule against the current official notice — https://neet.nta.nic.in
- Keep the same portrait for attendance and counselling. NTA advises keeping 6–8 passport prints and 4–6 postcard prints measuring 4 × 6 inches. TODO(verify): recheck every numeric requirement and cycle-specific rule against the current official notice — https://neet.nta.nic.in
- Prepare your scanned passport photo and signature for JEE Main 2027, then complete the live camera step in the NTA form. TODO(verify): recheck every numeric requirement and cycle-specific rule against the current official notice — https://jeemain.nta.nic.in
- Show about 80% face, including the ears. Keep your face uncovered and retain its natural appearance. TODO(verify): recheck every numeric requirement and cycle-specific rule against the current official notice — https://jeemain.nta.nic.in
- TODO(verify): recheck every numeric requirement and cycle-specific rule against the current official notice — https://jeemain.nta.nic.in
- The JEE Main 2027 bulletin asks for a live image during registration as well as a saved passport JPG. TODO(verify): recheck every numeric requirement and cycle-specific rule against the current official notice — https://jeemain.nta.nic.in
- The NTA checklist specifies a recent colour passport JPG from 10 to 200 KB. Use a white background and keep the ears visible. TODO(verify): recheck every numeric requirement and cycle-specific rule against the current official notice — https://jeemain.nta.nic.in
- Export a clearly readable scan of your signature as a 10–100 KB JPG. TODO(verify): recheck every numeric requirement and cycle-specific rule against the current official notice — https://jeemain.nta.nic.in
- Prepare the two image files for the 2026 Civil Services Common Application Form, including a single scan of three handwritten signatures. TODO(verify): recheck every numeric requirement and cycle-specific rule against the current official notice — https://upsconline.nic.in
- TODO(verify): recheck every numeric requirement and cycle-specific rule against the current official notice — https://upsconline.nic.in
- The upload guide gives 20–100 KB and 350–500 pixels. This preset keeps both image dimensions within that pixel range. TODO(verify): recheck every numeric requirement and cycle-specific rule against the current official notice — https://upsconline.nic.in
- Use a clearly framed JPG from 20 to 200 KB for the saved photo. UPSC also captures a live photo during the Common Application Form. TODO(verify): recheck every numeric requirement and cycle-specific rule against the current official notice — https://upsconline.nic.in
- These presets follow the 2026 Civil Services notice and the common portal instructions. Check the notification issued for your examination before using the same settings. TODO(verify): recheck every numeric requirement and cycle-specific rule against the current official notice — https://upsconline.nic.in
- Crop excess margins while keeping the entire signature visible. CGL and CHSL specify approximate physical dimensions; the GD annexure also specifies 300 dpi. TODO(verify): recheck every numeric requirement and cycle-specific rule against the current official notice — https://ssc.gov.in
- TODO(verify): recheck every numeric requirement and cycle-specific rule against the current official notice — https://ssc.gov.in
- Export the JPG and confirm it falls within 10–20 KB. Zoom in to check the thinnest strokes. TODO(verify): recheck every numeric requirement and cycle-specific rule against the current official notice — https://ssc.gov.in
- The 2026 CGL, CHSL and GD instructions and the 2025 MTS notice give the same approximate signature shape. For MTS, check the notice for the cycle you are entering. TODO(verify): recheck every numeric requirement and cycle-specific rule against the current official notice — https://ssc.gov.in
- The 2026 CGL notice specifies a 10–20 KB JPEG signature with a width of about 6 cm and a height of about 2 cm. The GD notice also specifies 300 dpi. TODO(verify): recheck every numeric requirement and cycle-specific rule against the current official notice — https://ssc.gov.in
- The cited 2026 CGL and GD instructions use physical dimensions. A universal 140 × 60 pixel setting could give you the wrong shape. TODO(verify): recheck every numeric requirement and cycle-specific rule against the current official notice — https://ssc.gov.in
- TODO(verify): recheck every numeric requirement and cycle-specific rule against the current official notice — https://www.ibps.in
- For the PO/MT XVI declaration, copy the wording directly from Annexure III, PDF page 41, linked below. Use the declaration in your own notification for other posts. TODO(verify): recheck every numeric requirement and cycle-specific rule against the current official notice — https://www.ibps.in
- PO/MT XVI asks for 20–50 KB. Its preferred size is 200 × 230 pixels. The portal also captures a live photograph. TODO(verify): recheck every numeric requirement and cycle-specific rule against the current official notice — https://www.ibps.in
- Use a 20–50 KB JPG. The preferred dimensions are 240 × 240 pixels. Before saving, zoom in and check that the print is distinct. TODO(verify): recheck every numeric requirement and cycle-specific rule against the current official notice — https://www.ibps.in
- For PO/MT XVI, use a 10–20 KB JPG. The scanning instructions prefer 140 × 60 pixels. TODO(verify): recheck every numeric requirement and cycle-specific rule against the current official notice — https://www.ibps.in
- Prepare your signature for RRB NTPC Graduate CEN 06/2026. The portal captures your photo live and has a separate PDF field for eligible travel-pass applicants. TODO(verify): recheck every numeric requirement and cycle-specific rule against the current official notice — https://www.rrbapply.gov.in
- Scan at 100 dpi or higher. Centre the full signature and check the outer strokes in the preview. TODO(verify): recheck every numeric requirement and cycle-specific rule against the current official notice — https://www.rrbapply.gov.in
- TODO(verify): recheck every numeric requirement and cycle-specific rule against the current official notice — https://www.rrbapply.gov.in
- For eligible applicants requesting the free train travel pass. CEN 06/2026 requires a PDF smaller than 400 KB. TODO(verify): recheck every numeric requirement and cycle-specific rule against the current official notice — https://www.rrbapply.gov.in
- CEN 06/2026 specifies a 30–49 KB JPG, at least 140 pixels wide and 60 pixels high. Larger dimensions can meet the minimum. TODO(verify): recheck every numeric requirement and cycle-specific rule against the current official notice — https://www.rrbapply.gov.in
- This CUET UG checklist is an unpublished-requirements scaffold. It does not provide an official preset. TODO(verify): current CUET UG notice, document types, formats, minimum/maximum KB, dimensions, background, capture and signature rules — https://cuet.nta.nic.in/
- TODO(verify)
- TODO(verify): current CUET UG notice, document types, formats, minimum/maximum KB, dimensions, background, capture and signature rules — https://cuet.nta.nic.in/
- TODO(verify): whether CUET UG requires live capture or a saved upload — https://cuet.nta.nic.in/
- TODO(verify): current live capture instructions — https://cuet.nta.nic.in/
- This GATE checklist is an unpublished-requirements scaffold. It does not provide an official preset. TODO(verify): current GATE notice, document types, formats, minimum/maximum KB, dimensions, background, capture and signature rules — https://gate2026.iitg.ac.in/
- TODO(verify): current GATE notice, document types, formats, minimum/maximum KB, dimensions, background, capture and signature rules — https://gate2026.iitg.ac.in/
- TODO(verify): whether GATE requires live capture or a saved upload — https://gate2026.iitg.ac.in/
- TODO(verify): current live capture instructions — https://gate2026.iitg.ac.in/
- This NDA checklist is an unpublished-requirements scaffold. It does not provide an official preset. TODO(verify): current NDA notice, document types, formats, minimum/maximum KB, dimensions, background, capture and signature rules — https://upsc.gov.in/
- TODO(verify): current NDA notice, document types, formats, minimum/maximum KB, dimensions, background, capture and signature rules — https://upsc.gov.in/
- TODO(verify): whether NDA requires live capture or a saved upload — https://upsc.gov.in/
- TODO(verify): current live capture instructions — https://upsc.gov.in/
- This CTET checklist is an unpublished-requirements scaffold. It does not provide an official preset. TODO(verify): current CTET notice, document types, formats, minimum/maximum KB, dimensions, background, capture and signature rules — https://ctet.nic.in/
- TODO(verify): current CTET notice, document types, formats, minimum/maximum KB, dimensions, background, capture and signature rules — https://ctet.nic.in/
- TODO(verify): whether CTET requires live capture or a saved upload — https://ctet.nic.in/
- TODO(verify): current live capture instructions — https://ctet.nic.in/
- This SBI PO checklist is an unpublished-requirements scaffold. It does not provide an official preset. TODO(verify): current SBI PO notice, document types, formats, minimum/maximum KB, dimensions, background, capture and signature rules — https://sbi.co.in/web/careers
- TODO(verify): current SBI PO notice, document types, formats, minimum/maximum KB, dimensions, background, capture and signature rules — https://sbi.co.in/web/careers
- TODO(verify): whether SBI PO requires live capture or a saved upload — https://sbi.co.in/web/careers
- TODO(verify): current live capture instructions — https://sbi.co.in/web/careers
- This Passport Seva checklist is an unpublished-requirements scaffold. It does not provide an official preset. TODO(verify): current Passport Seva notice, document types, formats, minimum/maximum KB, dimensions, background, capture and signature rules — https://www.passportindia.gov.in/
- TODO(verify): current Passport Seva notice, document types, formats, minimum/maximum KB, dimensions, background, capture and signature rules — https://www.passportindia.gov.in/
- TODO(verify): whether Passport Seva requires live capture or a saved upload — https://www.passportindia.gov.in/
- TODO(verify): current live capture instructions — https://www.passportindia.gov.in/
- This PAN card checklist is an unpublished-requirements scaffold. It does not provide an official preset. TODO(verify): current PAN card notice, document types, formats, minimum/maximum KB, dimensions, background, capture and signature rules — https://www.incometax.gov.in/
- TODO(verify): current PAN card notice, document types, formats, minimum/maximum KB, dimensions, background, capture and signature rules — https://www.incometax.gov.in/
- TODO(verify): whether PAN card requires live capture or a saved upload — https://www.incometax.gov.in/
- TODO(verify): current live capture instructions — https://www.incometax.gov.in/
- This Maharashtra PSC checklist is an unpublished-requirements scaffold. It does not provide an official preset. TODO(verify): current Maharashtra PSC notice, document types, formats, minimum/maximum KB, dimensions, background, capture and signature rules — https://mpsc.gov.in/
- TODO(verify): current Maharashtra PSC notice, document types, formats, minimum/maximum KB, dimensions, background, capture and signature rules — https://mpsc.gov.in/
- TODO(verify): whether Maharashtra PSC requires live capture or a saved upload — https://mpsc.gov.in/
- TODO(verify): current live capture instructions — https://mpsc.gov.in/
- Record which setting you changed and compare the new export with the previous file. If dimensions were wrong, correct those before judging file size. If the face is unclear, improve the original rather than repeatedly recompressing the damaged result. After a successful upload, check the portal preview and any confirmation screen. Do not assume an accepted file picker means final approval. TODO(verify): current NEET and JEE capture, framing and text-strip rules — https://neet.nta.nic.in/ and https://jeemain.nta.nic.in/ . For an unexplained rejection, use the official help channel and quote the error without sharing your credentials.
- There is no setting that guarantees every photo will fit 20 KB without visible loss. If a target fails at required dimensions, retaking the photo in better light can reduce noise and improve compressibility. Do not blur facial features to make the number smaller. Check the final downloaded file, including its format, dimensions and any minimum size. TODO(verify): current SSC and IBPS document-specific upload ranges — https://ssc.gov.in/ and https://www.ibps.in/ . If the rules conflict, ask the receiving organisation rather than silently changing required dimensions.
- Open both exports side by side and match each to its own checklist. Check the actual format as well as the filename extension, and inspect the signature at the size that will be submitted. Keep photographs, signatures and declarations separate unless the official instructions explicitly ask for a combined sheet. TODO(verify): current UPSC and IBPS pen-colour, handwriting, live-photo and document-specific size requirements — https://upsc.gov.in/ and https://www.ibps.in/ . Acceptance remains the receiving organisation’s decision; a local format check cannot establish that the handwriting belongs to the applicant or that a portrait satisfies every visual rule.
- For paper, print at Actual size or 100% and measure one photograph with a ruler. Fit-to-page can enlarge a small image across the sheet. For an online upload, check actual width, height, format and byte size in the exported file. Do not use a screenshot of the preview because screen scaling can change the pixel dimensions. TODO(verify): whether the current NEET notice specifies physical dimensions, pixels or density for each attachment — https://neet.nta.nic.in/ . Keep the original camera image and the final export separate so that a later requirement change does not force you to enlarge an already reduced copy.
- The cleaner changes the paper appearance; use Resize image separately when a form specifies width, height or a file-size range. Choose the actual accepted format and download the result instead of taking a screenshot. Open the download and confirm that it still contains the entire signature and meets both minimum and maximum limits. TODO(verify): current RRB NTPC and UPSC signature ink, handwriting, dimensions and KB rules — https://rrb.indianrailways.gov.in/ and https://upsc.gov.in/ . This workflow prepares a scanned signature image. It does not create a cryptographic digital signature or guarantee that a particular office will accept the document.
- Read whether the portal expects one combined document or separate attachments. A single upload field does not necessarily mean every supporting document belongs in it. List the required pages in reading order and remove accidental duplicate scans. Keep source documents unchanged in a separate folder. If the instructions prescribe a naming convention, apply it to the finished export. TODO(verify): current RRB certificate attachment type and size limits — https://rrb.indianrailways.gov.in/ . Other government portals can use entirely different limits and document categories.
- Passport-size is an everyday description, not a complete specification. A passport application, exam registration, school record and printed identity card need not use the same photograph. Identify whether you are preparing a digital upload, a physical print or a sheet of repeated copies. Read the current instructions for that destination before cropping. TODO(verify): current Passport Seva dimensions, background, head framing and photo capture arrangements for the relevant service and applicant category — https://www.passportindia.gov.in/ . Do not treat a printing preset as evidence of official acceptance.
- A technically white background does not establish compliance with an application’s photo rules. Read the receiving instructions before replacing anything, especially when the photograph is used for identity checks. TODO(verify): current NEET and JEE restrictions on background replacement and digital alteration — https://neet.nta.nic.in/ and https://jeemain.nta.nic.in/ . If the instructions require a fresh camera photo or prohibit the edit you need, retake the photograph against a suitable wall. Keep an untouched original so you can compare the result or return to the source.
- Choose 3.5 × 4.5 cm when the application instructions explicitly request a photograph 35 mm wide and 45 mm high. This page prepares that rectangle; it does not establish which application cycle accepts it. A school admission form, recruitment attachment and printed identity photograph can have different requirements even when their photo boxes look alike. Read the instructions beside the actual upload field before selecting a preset. TODO(verify): confirm current Passport Seva uses of this size and any applicable digital KB range — https://www.passportindia.gov.in/ . There is no universal typical KB range that can safely be applied to every form requesting this physical size.
- The 2 × 2.5 cm preset creates a compact 4:5 portrait. Use it for a small photograph box or digital attachment only when the receiving form explicitly asks for 20 × 25 mm. Do not select it merely because an application calls its attachment a passport-size photo: that phrase does not specify a single dimension. Institution-specific admission forms and identity-card instructions must be checked individually. TODO(verify): identify current SSC forms, if any, accepting this size and their minimum and maximum KB values — https://ssc.gov.in/ . Until that check is complete, no SSC acceptance claim or typical KB range is attached to this preset.
- TODO(verify): NEET UG Passport photo: format=JPG, minKB=10, maxKB=200 — https://neet.nta.nic.in
- TODO(verify): NEET UG Signature: format=JPG, minKB=10, maxKB=100 — https://neet.nta.nic.in
- TODO(verify): NEET UG Fingers and thumbs of both hands: format=JPG, minKB=50, maxKB=200 — https://neet.nta.nic.in
- TODO(verify): JEE Main Passport photo: format=JPG, minKB=10, maxKB=200 — https://jeemain.nta.nic.in
- TODO(verify): JEE Main Signature: format=JPG, minKB=10, maxKB=100 — https://jeemain.nta.nic.in
- TODO(verify): UPSC Photo: format=JPG, minKB=20, maxKB=200 — https://upsconline.nic.in
- TODO(verify): UPSC UPSC triple signature: format=JPG, minKB=20, maxKB=100, signatureRows=3, minWidthPx=350, minHeightPx=350, maxWidthPx=500, maxHeightPx=500 — https://upsconline.nic.in
- TODO(verify): SSC Signature: format=JPG, minKB=10, maxKB=20, widthMm=60, heightMm=20, dpi=300, cropAspect=3, physicalSize=About 6 × 2 cm — https://ssc.gov.in
- TODO(verify): IBPS Passport photo: format=JPG, minKB=20, maxKB=50, widthPx=200, heightPx=230 — https://www.ibps.in
- TODO(verify): IBPS Signature: format=JPG, minKB=10, maxKB=20, widthPx=140, heightPx=60 — https://www.ibps.in
- TODO(verify): IBPS Left thumb impression: format=JPG, minKB=20, maxKB=50, widthPx=240, heightPx=240, dpi=200 — https://www.ibps.in
- TODO(verify): IBPS Handwritten declaration: format=JPG, minKB=50, maxKB=100, widthPx=800, heightPx=400, dpi=200 — https://www.ibps.in
- TODO(verify): RRB NTPC Signature: format=JPG, minKB=30, maxKB=49, minWidthPx=140, minHeightPx=60, dpi=100 — https://www.rrbapply.gov.in
- TODO(verify): RRB NTPC SC/ST free-travel certificate: format=PDF, maxKB=400 — https://www.rrbapply.gov.in
- TODO(verify): CUET UG verification date pending — https://cuet.nta.nic.in/
- TODO(verify): GATE verification date pending — https://gate2026.iitg.ac.in/
- TODO(verify): NDA verification date pending — https://upsc.gov.in/
- TODO(verify): CTET verification date pending — https://ctet.nic.in/
- TODO(verify): SBI PO verification date pending — https://sbi.co.in/web/careers
- TODO(verify): Passport Seva verification date pending — https://www.passportindia.gov.in/
- TODO(verify): PAN card verification date pending — https://www.incometax.gov.in/
- TODO(verify): Maharashtra PSC verification date pending — https://mpsc.gov.in/

## Phase 6 implementation
Removed the existing AdSense loader/account tag and kept one commented insertion point in the document layout. ads.txt now contains the requested {{PUB_ID}} placeholder. Offline status has meaningful initial HTML and switches to transient loading status only after mounting. Sitemap dates come from each record’s updated field or its content dependency history/mtime, never a single build date. Sitemap and generated discovery documents omit noindex pages and redirects. Home and language-switch shortcuts now use the live preset destinations. Added a homepage breadcrumb so every public page has breadcrumb JSON-LD. Existing organisation metadata was retained from the repository, not invented.

The HTML SEO audit is `npm run check:seo`; it writes seo-report.json. It parses detached built HTML without executing page scripts, counts main content without navigation/footer/form controls, checks all public-page titles/descriptions for duplicates, verifies canonicals and sitemap exclusions, and checks internal URLs/fragments. Browser regression runner: `node scripts/check-adsense-browser.mjs` (starts/stops a local production server). Pass a workflow name to rerun only a failed workflow.

### Build check
`npm run build` passed: 67 generated HTML pages and offline assets. Dependencies were restored with `npm ci` from the existing lockfile; no dependency versions changed. `npm run check` and `git diff --check` passed.

### Unit and generated-content checks
`npm test`: 75 tests passed, 0 failed. Sitemap and IndexNow assertions now distinguish indexable routes from accessible noindexed routes. Exam-validation tests still pass with the preserved existing numeric presets.

### SEO check
SEO audit: 67 HTML pages; 47 indexable; 47 sitemap URLs.
PASS: zero duplicate titles/descriptions, thin indexable pages, missing/non-self canonicals, sitemap exclusions, or broken internal links.
Minimum indexable main content: 307 words (/contact). Retained size-specific editorial prose alone: 292 and 321 words. Eight guide bodies: 341–358 words each, excluding navigation and related links.

### Browser and visual checks
All 21 tool workflows passed export checks across the core, combined and dedicated browser suites. NEET preset JPG export passed. PDF previews, hydration, offline navigation and HTTP 404 passed. All routes passed 320/1440 px layout checks; representative routes passed 390/768/1024 px, dialog, keyboard and touch-target checks. Six redirects returned HTTP 301 and loaded their matching dimensions; query-only navigation and base canonicals passed. Hindi descendants and exam scaffolds returned 200 with noindex. Static article/FAQ schema and absent ad loader were checked.

Visual inspection of the new article revealed a legacy `nav a:last-child` mobile rule hiding TOC and breadcrumb links. Added a narrowly scoped GuidePage.module.css override using the existing typography and colours, plus a mobile visibility/anchor test. Final production rebuild, all 75 tests, SEO audit, mobile TOC visibility/anchor check and full responsive sweep passed after that correction. The corrected mobile article screenshot was inspected. Screenshots and browser workflow results are in ui-audit/adsense (generated, ignored by Git).
