import Link from "next/link";
import ContactForm from "./ContactForm.js";
import { FaqItem } from "./FaqList.js";
export const pageBodies = {
  about: function Content() {
    return (
      <>
        <h2>Who runs MyDocPro</h2>
        <p>
          MyDocPro is run by Gobind Singh in Sangrur, Punjab, India, and
          started in 2026. It is an independent, free toolkit for preparing
          everyday Indian application documents: exam photographs and signatures,
          passport-size prints, scanned forms and PDF attachments. Questions,
          corrections and feedback go to{" "}
          <a href="mailto:info@mydocpro.co.in">info@mydocpro.co.in</a>, and
          messages are read by the people who maintain the site.
        </p>
        <h2>Why it was built</h2>
        <p>
          MyDocPro brings everyday paperwork tasks into one browser workspace:
          preparing a readable application photo, reducing an attachment,
          cleaning a signature scan and arranging PDF pages. The tools are free
          and do not require an account. The aim is to help people understand
          what changed in their file, inspect the result and submit it
          themselves to the organisation that requested it.
        </p>
        <h2>How your files are processed</h2>
        <p>
          Image operations use JavaScript and browser image drawing APIs. PDF
          operations use client-side PDF libraries, and supported decoding and
          background-removal features use WebAssembly runtimes. Your browser
          reads the selected file into local memory and generates the download
          on your device. Selected document files are not uploaded to our
          application server for processing. The website still downloads code
          and models, and ordinary hosting and analytics requests are separate
          from document processing.
        </p>
        <p>
          This architecture makes device resources important. Large page
          collections or high-resolution images can exceed available memory,
          especially on a phone. Keep originals and save completed downloads
          before closing the tab. Browser storage used for offline code is not a
          backup of your paperwork. The{" "}
          <Link href="/privacy">privacy notice</Link> explains storage,
          analytics and contact messages separately.
        </p>
        <h2>How requirements are checked</h2>
        <p>
          Each exam preset lists its source and review date. Compare the year
          and recruitment process with your application. Where two instructions
          differ, the checklist explains the export target. For applications
          without a verified preset, use the values in your own form. To report
          a correction, include the notice, application cycle, document field
          and relevant section.
        </p>
        <h2>What you can use here</h2>
        <p>
          The site groups its tools by job. For photographs there are
          resizing to exact pixels or centimetres, compression to a maximum
          file size, cropping, white-background cleanup and passport sheets.
          For signatures there is a cleaner that keeps thin strokes. For
          documents there are scanning, JPG to PDF, merge, split, reorder, sign
          and compress tools. Each tool page explains the settings in plain
          language, lists its limits and answers common questions. Written
          guides under <Link href="/guides">Guides</Link> walk through complete
          tasks, such as preparing an exam photo or scanning a form on a phone.
        </p>
        <h2>Editorial standards</h2>
        <p>
          Guides and tool instructions are written to explain a process, not to
          repeat a form’s wording. We state what a tool does and what it cannot
          do, we avoid promising that any file will be accepted, and we say so
          when a rule can only be confirmed on an official notice. Exam sizes
          are tied to the organisation’s own published instructions, shown with
          a review date. When a notice changes, the preset or page is corrected
          and the change is recorded in the <Link href="/updates">update log</Link>.
          Pages without a verified source are marked and kept out of search
          results until they are checked.
        </p>
        <h2>What MyDocPro does not do</h2>
        <p>
          MyDocPro does not submit applications for you, does not store your
          paperwork in an account, and is not affiliated with any examination
          body, ministry or government portal. It cannot override a portal’s
          rules. Always read the current official notice and check the final
          file before you upload it.
        </p>
        <h2>Funding</h2>
        <p>
          The tools are free to use. The site may show advertising to cover
          hosting costs. Advertising is kept apart from upload, process and
          download controls, and it does not influence how a file is processed
          or what the guides recommend.
        </p>
        <h2>Built by the same team</h2>
        <p>
          <a href="https://myledgerpro.in/">MyLedgerPro</a> and{" "}
          <a href="https://greetlo.in/">Greetlo</a> are sister products built by
          the same team. They have their own workflows and policies. Using
          MyDocPro does not require signing up for either product.
        </p>
        <p>
          Read the <Link href="/updates">dated update log</Link> for changes to
          these tools and guides. To report a problem, send the tool URL and a
          description through <Link href="/contact">Contact</Link>, without
          attaching private identity documents.
        </p>
      </>
    );
  },
  terms: function Content() {
    return (
      <>
        <p>
          Last updated: 17 December 2026. These terms describe use of MyDocPro’s
          browser tools and explanatory content.
        </p>
        <h2>Using the tools</h2>
        <p>
          You may use the tools to prepare files that you own or are authorised
          to handle. Keep an unchanged original and inspect every generated
          download before relying on it. Do not use the tools to misrepresent a
          document, impersonate another person or reproduce a signature without
          permission. You remain responsible for selecting the correct file and
          submitting it to the intended recipient.
        </p>
        <h2>Results and application requirements</h2>
        <p>
          Dimensions, format and byte-size checks describe technical properties.
          They do not authenticate a document, establish identity or guarantee
          acceptance by an examination body, government office or other
          recipient. Official instructions can differ by application cycle and
          document category. Follow the current notice and the actual upload
          field. Complete any required live capture in the application portal.
        </p>
        <p>
          A signature placed on a PDF is a visual mark; this tool does not issue
          a signing certificate or determine legal validity. Editing a PDF may
          affect existing digital signatures, form fields or other document
          features. Save the original and confirm the receiving organisation’s
          workflow before modifying a signed or official document.
        </p>
        <h2>Availability and file care</h2>
        <p>
          The tools depend on browser capabilities, available memory and the
          source file’s condition. A size target may be unattainable without
          losing necessary detail. An interrupted session may lose unsaved work,
          and an offline cache can be cleared by the browser. Download completed
          results and keep your own backups. The service does not promise
          uninterrupted availability or a particular processing outcome.
        </p>
        <h2>Privacy and external websites</h2>
        <p>
          Selected files are processed on your device. Support messages, hosting
          requests and analytics have different data flows, explained in the{" "}
          <Link href="/privacy">privacy notice</Link>. Links to official sources
          and sister products lead to independently operated services with their
          own terms. Check the destination before entering personal information.
        </p>
        <h2>Questions and changes</h2>
        <p>
          Contact <a href="mailto:info@mydocpro.co.in">info@mydocpro.co.in</a>{" "}
          with questions about these terms or a reported error. Include the
          relevant page and a non-sensitive description. Changes to these terms
          will carry an updated date; the{" "}
          <Link href="/updates">update log</Link> records significant tool and
          content changes. Nothing here is intended to remove rights that
          applicable law gives you.
        </p>
      </>
    );
  },
  privacy: function Content() {
    return (
      <>
        <p>
          {
            "Last updated: 4 December 2026. This notice describes the application included in this release."
          }
        </p>
        <h2>{"Your selected files"}</h2>
        <p>
          {
            "Images and PDFs are processed locally in your browser. The tools do not upload selected files or their contents to an application server. Generated downloads are created on your device. Avoid using shared devices for sensitive paperwork."
          }
        </p>
        <h2>{"Web requests and hosting"}</h2>
        <p>
          {
            "Opening the site downloads its code, icons and processing libraries. The public site is hosted on Hostinger. Hosting requests expose ordinary connection information, including your IP address and browser information, to the host. Local document processing does not make browsing the website anonymous."
          }
        </p>
        <h2>{"Browser storage"}</h2>
        <p>
          If you enable “Remember settings on this device”, numeric and dropdown
          preferences are saved locally for that tool. Names, dates, page
          selections, output filenames and documents are excluded. Reset
          settings deletes the saved preferences for that tool.
        </p>
        <p>
          {
            "The offline feature caches application code and icons. It does not deliberately cache your selected documents. Files and results are held in browser memory during use. Close the tab to end the session. Downloaded files remain on your device until you delete them; clear site data in browser settings to remove the offline cache."
          }
        </p>
        <h2>{"Advertising and analytics"}</h2>
        <p>
          We count visits to individual exam guides and measure when a tool
          prepares a result or you click a download link. These events identify
          the tool used. They do not include filenames, file contents, form
          entries or your tool settings. A download click does not tell us
          whether you saved the file.
        </p>
        <p>
          {
            "This site uses Google Analytics to measure visits and page views. The AdSense loader is disabled in this release. If Google AdSense is enabled later, Google and third-party vendors may use cookies to serve and measure ads based on prior visits to this and other websites. Analytics may use cookies and collect browser, device and website activity information. Selected files and their contents are not sent to Analytics by the document tools; processing stays on your device. Learn more about "
          }
          <a
            href={"https://policies.google.com/technologies/partner-sites"}
            target={"_blank"}
            rel={"noopener noreferrer"}
          >
            {"how Google uses information from sites that use its services"}
          </a>
          {" and manage advertising preferences in "}
          <a
            href={"https://www.google.com/settings/ads"}
            target={"_blank"}
            rel={"noopener noreferrer"}
          >
            {"Google Ads Settings"}
          </a>
          {
            ". Hosting-level services configured separately are outside the application code."
          }
        </p>
        <p>
          When advertising is enabled, third-party vendors, including Google and
          its advertising partners, may use advertising cookies to serve
          personalised ads based on visits to MyDocPro and other websites. You
          can opt out of personalised Google advertising through Google Ads
          Settings above. Some other vendors provide opt-out choices at{" "}
          <a
            href="https://www.aboutads.info/choices/"
            target="_blank"
            rel="noopener noreferrer"
          >
            the Digital Advertising Alliance’s consumer choice page
          </a>
          . Opting out of personalisation does not remove all advertisements.
        </p>
        <p>
          We also use Microsoft Clarity to understand page interactions through
          heatmaps and session recordings. Clarity receives page activity and
          browser and device information. We mark the application content,
          including file previews, filenames and contact fields, for masking in
          recordings. Clarity is configured to deny advertising and analytics
          cookie storage and use limited tracking without Clarity cookies. Learn
          more in the{" "}
          <a
            href="https://privacy.microsoft.com/privacystatement"
            target="_blank"
            rel="noopener noreferrer"
          >
            Microsoft Privacy Statement
          </a>
          .
        </p>
        <h2>{"Contact form and support email"}</h2>
        <p>
          {
            "When you submit the contact form, your name, email address, subject and message are sent to our server and email provider for support. A confirmation is sent to your email address. Hashed IP and email identifiers and submission times are temporarily retained for rate limiting, with a one-hour window. Contact submissions require an internet connection and are not stored in the offline cache."
          }
        </p>
        <p>
          {"If you email "}
          <a href={"mailto:info@mydocpro.co.in"}>{"info@mydocpro.co.in"}</a>
          {
            ", your message and email address are sent through email providers and are not covered by local file processing. Describe the issue without attaching identity documents, signatures or other sensitive files. You may use this address for privacy questions or requests concerning a support message."
          }
        </p>
      </>
    );
  },
  contact: function Content() {
    return (
      <>
        <p>
          Email: info@mydocpro.co.in. Use the form below or the email link to
          send a message.
        </p>
        <ContactForm />
        <p>
          {
            "For tool problems, content corrections or privacy questions, email "
          }
          <a href={"mailto:info@mydocpro.co.in"}>{"info@mydocpro.co.in"}</a>
          {"."}
        </p>
        <h2>{"Help us reproduce the problem"}</h2>
        <p>
          {
            "Include the tool name, browser and device, the settings you selected, the exact error message and approximate file size or page count. Explain what you expected and what happened. A small sample containing no personal information can be useful, but do not send private documents or signatures."
          }
        </p>
        <h2>Reporting an outdated requirement</h2>
        <p>
          Send the page URL, the official notice URL, application cycle and
          section that appears to disagree with our guidance. Tell us which
          attachment field is affected: photograph, signature, declaration or
          another document. A screenshot is not required; the published wording
          and source link are usually more useful. Do not include your
          application password, OTP, identity number or a copy of your
          signature.
        </p>
        <h2>Delivery and follow-up</h2>
        <p>
          The contact form needs an internet connection. Wait for its
          confirmation before assuming the message was sent. If delivery cannot
          be confirmed, use the email address above and mention that you tried
          the form so duplicate reports can be recognised. For a follow-up,
          reply in the same email conversation and describe any new steps or
          results. Support messages are separate from on-device document
          processing; see the privacy notice for that data flow.
        </p>
        <h2>{"Before contacting support"}</h2>
        <p>
          {"Try the steps in "}
          <Link href={"/help"}>{"Help and troubleshooting"}</Link>
          {
            ". If an application portal rejects your file, include its published size and format requirements as text. MyDocPro cannot override the portal’s requirements or guarantee acceptance."
          }
        </p>
        <p>
          {
            "Replies are sent by email as soon as the maintainers can read your message. A reply is not guaranteed before an application deadline; use the receiving organisation’s official support for submission decisions."
          }
        </p>
      </>
    );
  },
  help: function Content() {
    return (
      <>
        <FaqItem
          question="File size and dimensions are different"
          level={2}
          open
        >
          <p>
            {
              "A form may require both a pixel size and a maximum file size. Resize first, then compress and check the final dimensions again. General image compression can reduce dimensions to meet a low target. Photo presets preserve their calculated dimensions and report an error when the target is unattainable."
            }
          </p>
        </FaqItem>
        <FaqItem question="My PDF is too large or processing stopped" level={2}>
          <p>
            {
              "PDF inputs are limited to 100 MB total and 300 pages. Mobile devices may run out of memory below those limits. Try fewer pages or a lower rendering DPI, close other tabs and keep the browser open while processing. For protected or damaged PDFs, obtain a valid unlocked copy from its source."
            }
          </p>
        </FaqItem>
        <FaqItem question="The download is missing" level={2}>
          <p>
            {
              "Wait for the result link and select it. Check your browser’s Downloads list or the Files app. Some mobile browsers open a preview first; use its Save or Share action to save a copy. For multiple files, use Download all (ZIP) or the individual download links. Your original file is unchanged."
            }
          </p>
        </FaqItem>
        <FaqItem question="The output is unreadable or larger" level={2}>
          <p>
            {
              "Compare it with the original before deleting anything. Lower JPEG quality and DPI reduce detail; PNG may be larger than JPG. PDF compression first recompresses supported embedded images while retaining text; scanned PDFs may use image-only pages. A PDF that does not shrink is not offered for download. Keep the original when forms, accessibility or signatures matter."
            }
          </p>
        </FaqItem>
        <FaqItem question="Offline use and updates" level={2}>
          <p>
            {
              "Open the site online and wait for “✓ Works offline” before disconnecting. Browser storage eviction can remove the cache. Updates wait until all MyDocPro windows close to avoid interrupting work. Reopen online to receive a new version. If problems persist, save your downloads before clearing the site’s browser storage."
            }
          </p>
        </FaqItem>
        <h2>{"Still stuck?"}</h2>
        <p>
          <Link href={"/contact"}>{"Contact MyDocPro"}</Link>
          {
            " with the tool name and error message. Do not send personal documents."
          }
        </p>
      </>
    );
  },
  updates: function Content() {
    return (
      <>
        <h2>21 December 2026 — Fuller guides and clearer About page</h2>
        <p>
          Extended all nine guides with worked examples, troubleshooting steps
          and pre-upload checklists, including format choice, why scanned PDFs
          grow large, how to convert centimetres to pixels by hand and how to
          avoid common signature and background-editing mistakes. The About
          page now describes the tools, editorial standards, limits and how the
          site is funded, and unfinished owner placeholders were removed from
          the About and Contact pages.
        </p>
        <h2>17 December 2026 — Exam photo and signature requirements</h2>
        <p>
          Reviewed the JEE Main 2027, NEET UG 2026, UPSC Civil Services 2026 and
          IBPS PO/MT XVI upload instructions. The NEET hand impression checker
          now explains when a file meets only one of the two ranges in the
          bulletin. Checklists without a verified preset link to the relevant
          authority and the custom resizer.
        </p>
        <h2>4 December 2026 — Curated guidance and verification status</h2>
        <p>
          Consolidated six English photo-size pages into the custom resizer with
          preselected dimensions. The two retained size guides now explain their
          own framing and printing checks. Partial Hindi subpages remain
          available to readers but are excluded from search indexing until
          translation and editorial review are complete.
        </p>
        <p>
          Added eight practical guides covering rejection diagnosis, small JPEG
          targets, signature capture, DPI conversion, PDF bundles, print sheets
          and white backgrounds. Each guide connects readers to the relevant
          tools and application checklists. Tool pages now expose missing
          scan/sign FAQs and describe their actual input and output limitations.
        </p>
        <p>
          Exam checklists now distinguish historical source-check dates from
          outstanding verification. Eight new application checklists are
          explicit drafts with no invented numeric presets and no search
          indexing. Added terms, clearer owner placeholders and privacy
          disclosures. The AdSense loader is disabled; this release does not
          introduce ad placements.
        </p>
        <p>
          Sitemap generation excludes redirects and noindexed pages and uses
          content-specific modification dates. A built-HTML audit checks
          metadata, canonical URLs, main-content length and internal links so
          future content changes can be reviewed consistently.
        </p>
        <h2>25 November 2026 — Photo sizing and tool guidance</h2>
        <p>
          Added a centimetre, millimetre and pixel size table with presets,
          eight pre-filled photo-size pages, and a two-way DPI calculator. Exact
          2-inch photos are distinguished from 5 cm photos. Each tool now has
          visible answers about its settings and limitations.
        </p>
        <p>
          Individual result rows include download buttons. General image
          compression can reduce dimensions for small KB targets, while exact
          photo-size tools preserve the requested dimensions. Check the
          downloaded dimensions and readability before submitting a file.
        </p>
        <h2>{"27 October 2026 — Tool guidance and navigation"}</h2>
        <p>
          {
            "Added instructions, worked examples and troubleshooting for all 16 tools, including the effects of PDF raster compression, photo sizing, brightness thresholds and print-sheet scaling."
          }
        </p>
        <p>
          {
            "Added help and contact pages, expanded the privacy and About information, and provided static HTML for tool guidance. Added page-specific metadata, a sitemap and a missing-page response for static hosting."
          }
        </p>
        <h2>{"Reporting an issue"}</h2>
        <p>
          {"If a tool behaves differently from its guidance, "}
          <Link href={"/contact"}>{"send a correction"}</Link>
          {
            " with the tool name and a non-sensitive description. This log records shipped changes; it is not a promise of a particular update schedule."
          }
        </p>
      </>
    );
  },
};
