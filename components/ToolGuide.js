import { toolLimitations } from "../src/tool-limitations.js";
import { relatedArticles, articles } from "../src/data/guides.js";
import Link from "next/link";
import { Card } from "./ui.js";
import { guides, combinedGuideDetails } from "../src/tool-guides.js";
import { guideDetails } from "../src/tool-guide-details.js";
import { tools } from "../src/tools.js";
import ResizeImageGuide from "./ResizeImageGuide.js";
import ResizeFaqs from "./ResizeFaqs.js";
import { toolFaqs } from "../src/tool-faqs.js";
const relatedLabels = {
  "resize-image": "Resize photo width and height in cm or pixels",
  "compress-image": "Compress a photo to fit a KB limit",
  "compress-pdf": "Reduce PDF size with a 100 KB or 200 KB target",
  "jpg-to-pdf": "Convert JPG photos into one PDF",
  "pdf-to-image": "Convert PDF pages to JPG images",
  "split-pdf": "Split PDF pages or extract a page range",
  "scan-pdf": "Scan paper documents to PDF with your camera",
  "organize-pdf": "Reorder, rotate or delete PDF pages",
  "sign-pdf": "Fill in and sign a PDF",
  "pdf-toolkit": "Merge, organize and compress files in the PDF toolkit",
  "remove-background": "Remove a busy background from a portrait",
  "image-editor": "Crop, adjust and resize in the photo editor",
  "passport-sheet": "Make passport size photo sheets for printing",
};
export default function ToolGuide({ id }) {
  const g = guides[id],
    tool = tools.find((t) => t[0] === id),
    detail = guideDetails[id] || combinedGuideDetails[id];
  const related = detail
    ? detail.related.map((relatedId) => tools.find((t) => t[0] === relatedId))
    : [
        tools.find((t) => t[0] === g[5]),
        ...tools
          .filter((t) => t[3] === tool[3] && t[0] !== id && t[0] !== g[5])
          .slice(0, 2),
      ];
  return (
    <Card className="tool-guide" aria-label="Tool guidance">
      {id === "resize-image" ? (
        <ResizeImageGuide />
      ) : (
        <>
          <h2>{g[0]}</h2>
          <p>{g[1]}</p>
          {detail && (
            <>
              <h3>Step-by-step instructions</h3>
              <ol>
                {detail.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </>
          )}
          <h3>Worked example and checks</h3>
          <p>{g[2]}</p>
          {detail && (
            <>
              <h3>Check your download</h3>
              <p>{detail.checks}</p>
            </>
          )}
        </>
      )}
      {id === "compress-image" && (
        <p>
          Need exact dimensions as well as a file-size limit?{" "}
          <Link href="/resize-image">
            Resize your photo in cm or mm and set a KB limit
          </Link>{" "}
          in one step. This preserves the requested pixel dimensions;
          compression here may reduce them to meet a very small target.
        </p>
      )}
      {id === "exam-photo" && (
        <p>
          If your form specifies a size outside these presets,{" "}
          <Link href="/resize-image">
            set custom photo dimensions in centimetres or millimetres
          </Link>
          , choose DPI and enter a maximum KB size. Check the current form’s
          requirements before choosing the values.
        </p>
      )}
      {id === "passport-sheet" && (
        <p>
          Need one digital photo rather than a printable sheet?{" "}
          <Link href="/resize-image">Resize a single photo in cm or mm</Link>{" "}
          and optionally set its KB limit. Use this sheet tool when you need
          several copies arranged for printing.
        </p>
      )}
      {id === "merge-pdf" && (
        <>
          <h3>Combine PDFs and photos in one file</h3>
          <p>
            For example, add a two-page PDF application and a one-page PDF
            certificate, then add a JPG receipt. Put the application first,
            certificate second and receipt last: the result should have four
            pages. The receipt becomes an A4 page; the PDF pages retain their
            existing sizes. Check the thumbnails before merging and count the
            pages in the downloaded file.
          </p>
          <h3>Which documents can I merge here?</h3>
          <p>
            Use PDF files and supported images. Word documents, Excel workbooks
            and PowerPoint presentations must first be exported to PDF in their
            original application. This tool combines pages; it does not perform
            Word mail merge, OCR or edit the wording inside a PDF.
          </p>
          <h3>Merge without uploading your documents</h3>
          <p>
            Your browser reads the selected files and creates the combined PDF
            locally. No account is needed to process or download it. Keep this
            tab open until the download is ready, and retain signed originals:
            merging can invalidate digital signatures.
          </p>
          <p>
            Need only part of a document?{" "}
            <Link href="/split-pdf">Extract PDF pages</Link> before merging.
            After combining files,{" "}
            <Link href="/compress-pdf">compress the PDF</Link> if your
            destination sets a file-size limit, then check the final size and
            readability.
          </p>
        </>
      )}
      {id === "name-date" && (
        <>
          <h3>When a name and date strip is used</h3>
          <p>
            Some application forms ask for a photograph with the candidate’s
            name and the date the photo was taken printed beneath it. This tool
            adds a plain white strip below your picture and writes the text you
            enter on it. It does not decide whether your form needs the strip,
            so read the current instructions first and add it only if they ask.
          </p>
          <h3>Worked example</h3>
          <p>
            For a 3.5 × 4.5 cm photo, enter the name exactly as it appears on
            your application, pick DD-MM-YYYY, and process. The strip makes the
            image taller than the original, so the output no longer matches the
            starting dimensions. If the portal fixes the final width and height,{" "}
            <Link href="/resize-image">resize the complete image</Link>{" "}
            afterwards, then{" "}
            <Link href="/compress-image">compress it to the KB limit</Link> and
            read the text again at actual size.
          </p>
          <h3>Common mistakes to avoid</h3>
          <ul>
            <li>
              Using a long name that shrinks to unreadable text: shorten
              initials only if the form allows it.
            </li>
            <li>
              Compressing heavily after adding text, which blurs thin letters.
            </li>
            <li>
              Using a date format the portal does not accept: check whether it
              expects day first or year first.
            </li>
          </ul>
          <p>
            Your photo is processed in your browser and is not uploaded. For
            exam-specific photo sizes, see the{" "}
            <Link href="/exam-photo">exam photo resizer</Link> and the{" "}
            <Link href="/exam-photo/upsc">UPSC checklist</Link>.
          </p>
        </>
      )}
      {id === "split-pdf" && (
        <p>
          Need to join the extracted pages with other files?{" "}
          <Link href="/merge-pdf">Merge PDFs</Link> afterwards, or{" "}
          <Link href="/compress-pdf">compress the result</Link> if the receiving
          site sets a size limit.
        </p>
      )}
      {id === "compress-pdf" && (
        <p>
          A scanned PDF is often large because each page is a photo. You can{" "}
          <Link href="/split-pdf">split off only the pages you need</Link>{" "}
          first. For a text-only document, try{" "}
          <Link href="/scan-pdf">scanning in black and white</Link> and check
          that every line remains legible.
        </p>
      )}
      {id === "scan-pdf" && (
        <>
          <h3>Should I scan a photo or convert it to PDF?</h3>
          <p>
            If the page looks wider at one end or you can see the desk around
            it, use the scanner to line up the four corners. If you already have
            straight, cropped images,{" "}
            <Link href="/jpg-to-pdf">combine the photos into a PDF</Link>{" "}
            without adjusting each page.
          </p>
          <p>
            For a form with a faint signature, zoom in on the preview and
            compare Enhanced with Original. Check the signature and the smallest
            text again in the saved PDF before you send it.
          </p>
        </>
      )}
      {id === "jpg-to-pdf" && (
        <p>
          To put an ID front and back on one page, use{" "}
          <Link href="/join-images">join images into a single A4 sheet</Link>{" "}
          before converting.
        </p>
      )}
      {id === "crop-image" && (
        <p>
          A crop changes the frame. To set the final dimensions,{" "}
          <Link href="/resize-image">
            resize the cropped photo in cm, mm or pixels
          </Link>
          . For several printed copies,{" "}
          <Link href="/passport-sheet">make a passport photo sheet</Link> after
          checking the required photo size.
        </p>
      )}
      {id === "white-background" && (
        <p>
          Finish the background first, then{" "}
          <Link href="/crop-image">crop the photo</Link> and{" "}
          <Link href="/resize-image">
            set its final dimensions and KB limit
          </Link>
          . For repeated copies on paper, use the{" "}
          <Link href="/passport-sheet">passport photo sheet maker</Link>.
        </p>
      )}
      {id === "signature" && (
        <p>
          Need a signature resizer for an application? First clean the scan
          here, then{" "}
          <Link href="/resize-image">
            resize the signature in pixels or cm and set its maximum KB
          </Link>
          . Read the current form’s width, height and file-size requirements.
          This cleaner does not set those final dimensions or create a digital
          signature.
        </p>
      )}
      {["image-editor", "pdf-toolkit", "sign-pdf", "scan-pdf"].includes(id) && (
        <ResizeFaqs faqs={toolFaqs(id)} />
      )}
      <h3>Limits and output quality</h3>
      <p>{toolLimitations[id]}</p>
      <h3>Related guides</h3>
      <ul>
        {(relatedArticles(id).length
          ? relatedArticles(id)
          : articles.filter(
              (a) =>
                a.slug ===
                (id.includes("pdf")
                  ? "pdf-government-size-limits"
                  : "dpi-pixels-cm"),
            )
        ).map((a) => (
          <li key={a.slug}>
            <Link href={`/guides/${a.slug}`}>{a.title}</Link>
          </li>
        ))}
      </ul>
      {tool[3] !== "pdf" && (
        <p>
          Preparing an application? Check the{" "}
          <Link href="/exam-photo/neet-ug">
            NEET UG photo and signature sizes
          </Link>{" "}
          or the{" "}
          <Link href="/exam-photo/upsc">
            UPSC photo and signature requirements
          </Link>{" "}
          against your current notice.
        </p>
      )}
      <h3>Related tools</h3>
      <ul className="related-tools">
        {related.map((t) => (
          <li key={t[0]}>
            <Link href={"/" + t[0]}>{relatedLabels[t[0]] || t[1]}</Link>
          </li>
        ))}
      </ul>
      <p>
        <Link href="/help">Troubleshooting and file privacy</Link>
      </p>
    </Card>
  );
}
