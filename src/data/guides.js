import { settingPresets } from "../settings-ui.js";
import { guideExtras } from "./guide-extras.js";

export const articles = [
  {
    slug: "exam-photo-rejected",
    title: "Why was my exam photo rejected? 10 common reasons and fixes",
    updated: "2026-12-17",
    description:
      "Diagnose upload errors separately from photo-content problems, with ten checks you can perform on your downloaded file.",
    tools: ["exam-photo", "resize-image", "compress-image"],
    exams: ["neet-ug", "jee-main"],
    sections: [
      [
        "Start with the actual rejection message",
        "Save the message before changing anything. A file-picker error usually concerns the attachment itself; a later review may concern the person, background or capture method. Download a fresh export to a clearly named folder and inspect that file, not only the editing preview. Keep the original so that an unsuccessful compression attempt does not become your only source. If the portal gives no explanation, work through the following checks in order instead of repeatedly lowering image quality.",
      ],
      [
        "Five technical checks",
        "1. Wrong format: exporting a real JPEG is different from renaming a PNG extension. 2. Too many bytes: check the downloaded size against the maximum, leaving a little room for differences in how the portal displays KB. 3. Too few bytes: a minimum is a separate requirement and cannot be satisfied by compressing more. 4. Wrong dimensions: confirm width and height, including their order; centimetres require a DPI choice to become pixels. 5. Wrong file selected: mobile download folders may contain several similarly named copies. Rename the intended export and open it once before selecting it in the portal.",
      ],
      [
        "Five visual and workflow checks",
        "6. Blur: start again with a sharper source; adding pixels cannot restore focus. 7. Clipped framing: inspect hair, chin and shoulders at the crop boundary. 8. Uneven background: retake in even light if editing removes hair or alters the face. 9. Missing or unwanted text: add a name/date strip only when the actual application requires one. 10. Wrong capture method: a saved photograph cannot replace a portal’s live-camera step. These are diagnostic categories, not universal official rules. A portal can impose additional requirements that a numerical checker cannot see.",
      ],
      [
        "Retest one change at a time",
        "Record which setting you changed and compare the new export with the previous file. Correct the dimensions before judging file size. If the face is unclear, start again with a sharper original. For NEET UG or JEE Main, check the current NTA bulletin for framing instructions and follow the separate live photo prompt in the application. After uploading, check the portal preview and confirmation screen. If the rejection is still unexplained, quote the error to the official help desk without sharing your credentials.",
      ],
    ],
  },
  {
    slug: "photo-under-20kb-50kb",
    title: "How to reduce photo size in KB without blurry faces",
    updated: "2026-12-15",
    description:
      "Choose the largest file size your form allows to keep facial details clear. Open the compressor with a 20 KB, 50 KB, 100 KB or 200 KB limit below.",
    shortcuts: settingPresets("target", "compress-image").map(([label, kb]) => [
      `/compress-image?kb=${kb}`,
      `Compress to ${label}`,
    ]),
    tools: ["compress-image", "resize-image", "crop-image"],
    exams: ["ssc", "ibps"],
    sections: [
      [
        "Why is a photo under 50 KB still rejected for its dimensions?",
        "A file-size limit and a dimension requirement are separate checks. A photo can be under 50 KB but still have the wrong width, height or aspect ratio. Start from the original in Resize image, enter the required pixel dimensions and maximum KB, and choose a permitted format. The resizer keeps those dimensions and reports an error if the limit cannot be met. Check the actual downloaded file rather than relying on its filename or preview.",
      ],
      [
        "When should I use 100 KB or 200 KB?",
        "Use the maximum printed beside the upload field. For example, if a form allows 50 to 200 KB, a clear 140 KB JPG already fits the size range. If another form caps the same photo at 100 KB, start from the original and choose 100 KB. MyDocPro leaves a 3% margin, so the 100 KB and 200 KB presets aim for at most 97,000 and 194,000 bytes respectively. Check the actual download against any minimum size too.",
      ],
      [
        "Crop and size before compression",
        "Work from the camera original. Remove irrelevant surroundings with a deliberate crop, but retain every part of the subject the application asks to see. If exact pixel dimensions are specified, use Resize image with those dimensions and an optional maximum KB. If only a maximum width is needed, the general compressor can reduce width as well as quality. This distinction matters: a smaller file is not useful when the compressor also takes it below the portal’s minimum resolution. Keep the downloaded width and height beside the byte count while checking the result.",
      ],
      [
        "How do I keep a 20 KB or 50 KB photo clear?",
        "Start with a sharp, evenly lit portrait. Crop spare background within the form’s framing rules. Choose the 20 KB or 50 KB preset that matches the stated maximum. The compressor targets up to 19,400 or 48,500 bytes respectively. Open the downloaded JPG at actual size and look at the eyes, hair and edges of glasses. If you see blocks or blur, try again from the original. Repeatedly compressing the same download can make those defects worse.",
      ],
      [
        "Know when to stop",
        "Some photos cannot fit a small limit at the required dimensions while keeping the face clear. Retake the photo in better light if the original is grainy. Before submitting, check the portal preview and confirm that you selected the right file. The sizes in this guide are examples. For an SSC or IBPS application, follow the current notice for each upload field.",
      ],
    ],
  },
  {
    slug: "photo-vs-signature",
    title: "Photo and Signature Uploads – Size, Format and Clarity",
    updated: "2026-12-17",
    description:
      "Prepare portraits and handwritten signatures as separate documents, preserving facial detail and complete pen strokes.",
    shortcuts: [
      ["/exam-photo/ssc", "SSC signature resizer"],
      ["/exam-photo/ibps", "IBPS photo and signature sizes"],
      ["/exam-photo/upsc", "UPSC photo and signature guide"],
    ],
    tools: ["signature", "resize-image", "exam-photo"],
    exams: ["upsc", "ibps"],
    sections: [
      [
        "Treat each upload field independently",
        "A photograph and a signature serve different purposes, so do not copy the settings from one field to the other. Record each field’s accepted format, minimum and maximum bytes, dimensions and capture instructions in a small checklist. A portal may accept a saved signature while requiring a live photograph. The labels beside the upload controls are more useful than a remembered preset from last year. Keep separate filenames so that you can identify the portrait and signature without relying on a tiny file-picker thumbnail.",
      ],
      [
        "Preserve the right kind of detail",
        "For a portrait, focus and tonal detail help make the face recognisable. For a signature, thin strokes, dots and the first and last letters must remain visible. A setting that makes a portrait pleasantly smooth can erase faint ink from a signature. Conversely, a hard black-and-white threshold can make facial features look unnatural. Use the signature cleaner on a well-lit paper scan, checking the preview after each change. It is not a handwriting generator and should not be used to reconstruct missing strokes.",
      ],
      [
        "Crop without changing the content",
        "A portrait crop normally balances the subject within a vertical rectangle, while a handwritten signature may be much wider than it is tall. Neither shape is an official rule by itself. Leave enough paper around the complete signature to avoid clipping loops or flourishes, then resize to the requested dimensions. Avoid stretching: independently forcing width and height can alter handwriting proportions. If a strict box requires padding, check whether the receiving instructions allow it. Work on a copy so that you can undo a crop that removed useful information.",
      ],
      [
        "Check the finished pair",
        "Open both exports side by side and match each to its own checklist. Check the actual format as well as the filename extension, and inspect the signature at the size you will submit. Keep photographs, signatures and declarations separate unless the instructions ask for a combined sheet. For UPSC or IBPS, check the notice for your specific recruitment. Confirm the ink colour, how many signatures belong in one image and whether you also need to take a live photo.",
      ],
    ],
  },
  {
    slug: "dpi-pixels-cm",
    title: "How to convert cm to pixels for prints and online forms",
    updated: "2026-12-17",
    description:
      "Work out the pixels for a 13 × 18 cm print, a 10 × 15 cm photo or a form upload. Learn when to change DPI, crop the image or reduce its file size.",
    shortcuts: [
      ["/cm-to-pixels?size=13x18", "Calculate 13 × 18 cm at 300 DPI"],
      ["/cm-to-pixels?size=10x15", "Calculate 10 × 15 cm at 300 DPI"],
    ],
    tools: ["cm-to-pixels", "resize-image", "passport-sheet"],
    exams: ["neet-ug"],
    sections: [
      [
        "How many pixels for a 13 × 18 cm or 10 × 15 cm print?",
        "At 300 DPI, use 1,535 × 2,126 pixels for 13 × 18 cm or 1,181 × 1,772 pixels for 10 × 15 cm. Swap the two numbers for a landscape photo. For a different density, divide each length in centimetres by 2.54 to get inches, multiply by the requested pixels per inch and round once at the end. For example, at 200 DPI the long edge of an 18 cm print is 18 ÷ 2.54 × 200, or 1,417 pixels.",
      ],
      [
        "Choose the right shape before resizing",
        "A 1,200 × 1,800 pixel photo has a 2-to-3 shape, the same as 10 × 15 cm. To fill a 13 × 18 cm frame with that photo, you would keep the full width and crop the height to about 1,662 pixels. Check both ends for faces or text before cropping. If the whole image must stay visible, choose a border. For an online form, follow its specified pixel dimensions. If it gives a size of 3.5 × 4.5 cm at 300 DPI, for example, that works out to 413 × 531 pixels. Check the separate file size limit in KB after exporting.",
      ],
      [
        "Metadata is not new image detail",
        "Changing a density label does not add information to the photograph. Resampling to more pixels can smooth the display but cannot recover a face that was out of focus. Similarly, a larger DPI number can make the encoded output larger if the tool recalculates dimensions from centimetres. MyDocPro writes selected print-density metadata to JPEG and PNG output; WebP does not carry that setting here. The receiving software may ignore metadata and use its own placement dimensions. Check the pixel grid when the upload specification uses pixels.",
      ],
      [
        "Test print and upload separately",
        "For paper, print at Actual size or 100% and measure one photograph with a ruler. Fit-to-page can enlarge a small image across the sheet. For an online upload, check the width, height, format and byte size of the exported file. A screenshot of the preview can change the pixel dimensions. For NEET UG, check the upload checklist in the current NTA bulletin before applying any print dimensions to a digital file. Keep the original camera image so you can make a fresh export if needed.",
      ],
    ],
  },
  {
    slug: "scan-documents-on-phone",
    title: "How to scan multiple pages into one PDF on your phone",
    published: "2026-12-17",
    updated: "2026-12-17",
    description:
      "Scan both sides of a form, fix crooked edges and check faint handwriting. Save the pages as one PDF or download just the signed page as a JPG.",
    shortcuts: [["/scan-pdf", "Open the online document scanner"]],
    tools: ["scan-pdf", "jpg-to-pdf", "compress-pdf", "organize-pdf"],
    exams: [],
    sections: [
      [
        "Plan the page order before taking photos",
        "Suppose you need to submit a two-sided form and a receipt in one PDF. Lay them out in reading order and count the sides with information. You need three photos, even though you have only two pieces of paper. If the form has a separate upload field for the receipt, leave it out of the main file. Check whether the recipient accepts a photo-based PDF. This scanner saves pictures of the pages, so the text won’t be searchable.",
      ],
      [
        "Photograph each side without glare or shadows",
        "Open the scanner on your phone and tap Take a photo. Place a light sheet on a darker, plain surface near a window. Hold the camera parallel to the page, leaving a narrow strip of background around every edge. Tap a line of small text to focus if your camera allows it. For a glossy receipt, move the light source or turn off the flash if a bright patch hides the amount. Repeat for the remaining sides. You can also use Choose pictures to select photos already on your phone.",
      ],
      [
        "Fix a crooked edge or a missing signature",
        "Tap the first thumbnail under Your pages. Look at the four dots on the original photo and the corrected preview. If you see a strip of desk, drag the nearest dots to the paper corners. If a date is missing, choose Whole photo and check whether it was captured. Retake the picture if the date is outside the frame. Try Enhanced for a grey page, then switch to Original if a pale signature or stamp fades. Compare the last digit of the receipt total with the paper copy.",
      ],
      [
        "Save all three pages or just one image",
        "Use the arrows under each thumbnail to put the front first, the signed back second and the receipt third. Choose PDF (all pages) under Save as. A4 with a small margin gives each page a consistent paper size. Same size as the scan follows the shape of each crop, which can suit a narrow receipt. Tap Create PDF and then Download PDF. If someone also needs the signed back as a JPG, select page 2, choose JPG (selected page), then tap Create JPG and Download JPG.",
      ],
      [
        "Check the saved file before closing the scanner",
        "Open the file from your downloads and count the pages. Zoom in on the signature, dates and receipt total. If the file is too large for the upload field, keep the first copy and try Compress PDF on a second copy. Compare the smallest text again. If compression makes a digit hard to read, check for duplicate pages or excess background before reducing the quality further. Keep the original photos until you have checked the submitted copy.",
      ],
    ],
  },
  {
    slug: "scan-signature-phone",
    title: "How to scan a signature on your phone so it stays readable",
    updated: "2026-12-17",
    description:
      "Capture a flat, evenly lit signature, clean the paper carefully and export without losing thin pen strokes.",
    tools: ["signature", "crop-image", "resize-image"],
    exams: ["rrb-ntpc", "upsc"],
    sections: [
      [
        "Prepare the paper and lighting",
        "Use a clean, flat sheet and follow the application’s instructions for handwriting and ink. Place the sheet where light is even, with no strong shadow from your hand or phone. Avoid a glossy surface that reflects the light into the camera. Make the original signature at a comfortable size rather than trying to write inside a tiny on-screen upload box. A clear capture gives the cleaner more information to work with and reduces the need for aggressive threshold settings later.",
      ],
      [
        "Hold the camera parallel",
        "Position the phone above the paper with its camera plane parallel to the page. Angled photographs can taper letters and make the baseline slant. Tap to focus on the ink, keep the phone still and inspect the capture before moving the sheet. Retake if the strokes are doubled, blurred or covered by a shadow. Avoid digital zoom when moving closer safely would give a better capture. Keep all flourishes inside the frame; a cleaner cannot reconstruct a clipped stroke faithfully.",
      ],
      [
        "Clean gently and compare",
        "Crop excess paper while keeping a margin around every stroke. Open the scan in the signature cleaner and adjust the white threshold gradually. Watch fine lines and dots, not just the overall whiteness of the paper. A lower threshold whitens more pixels and may erase pale ink; a higher threshold can retain shadows. Compare the cleaned output against the original at actual size. If the source is severely shaded, retaking it is usually more reliable than repeatedly processing the same damaged image.",
      ],
      [
        "Export for the correct field",
        "The cleaner adjusts the paper background. For RRB NTPC or UPSC, check your recruitment notice for the required signature layout, image dimensions and file size. Enter any dimensions and maximum KB in Resize image, choose an accepted format and download the result. Open the file and confirm that the crop includes every stroke and the file meets any minimum size too. If a form asks for a cryptographic digital signature, follow its signing instructions separately.",
      ],
    ],
  },
  {
    slug: "pdf-government-size-limits",
    title: "How to merge or compress PDFs for portals with size limits",
    updated: "2026-12-17",
    description:
      "Build an ordered document bundle, reduce unnecessary image data and check pages, text and file size before uploading.",
    shortcuts: [
      ["/scan-pdf", "Scan paper documents to PDF"],
      ["/organize-pdf", "Reorder or remove PDF pages"],
    ],
    tools: ["merge-pdf", "compress-pdf", "split-pdf"],
    exams: ["rrb-ntpc"],
    sections: [
      [
        "Plan the bundle before merging",
        "Check whether the portal expects one combined document or separate attachments. For example, before merging an RRB certificate with other records, check the recruitment notice for a dedicated certificate field, accepted file type and size limit. List the required pages in reading order and remove accidental duplicate scans. Keep source documents unchanged in a separate folder. If the instructions prescribe a naming convention, apply it to the finished export.",
      ],
      [
        "Arrange and inspect the pages",
        "Add PDFs or supported images to Merge PDF and use the thumbnails to inspect order and orientation. Images become PDF pages; existing PDF pages can have different sizes. Check the boundary between each source document, where missing or duplicated pages are easy to overlook. Use Split PDF if only a stated page range is required, then confirm that references to other pages still make sense. Count the pages in the final bundle rather than assuming the number of uploaded files equals the number of pages.",
      ],
      [
        "Choose compression based on content",
        "A scanned PDF can contain large page images, so reducing image resolution and JPEG quality may save substantial space. A text-focused PDF may already be compact and offer little reduction. MyDocPro first tries recompressing supported embedded images while preserving text; image-only documents may use a rendered-page fallback. A target is an attempt, not a promise. Strong compression can damage small print, stamps and signatures. Keep the original if the result is not smaller or if its readability no longer supports the document’s purpose.",
      ],
      [
        "Validate the exported document",
        "Open the downloaded PDF in a separate viewer and check page count, order, orientation and the smallest relevant text. Try selecting text if searchability matters. Check links and form fields when they are part of the document’s function. Editing can affect existing digital signatures, so preserve signed originals and confirm the receiving office’s process before altering them. Compare the actual output bytes with the portal limit. For this application, PDFs have a 100 MB input limit, with 100 MB total and up to 300 pages in general PDF operations; image inputs have a 25 MB limit. Device memory can impose a lower practical limit.",
      ],
    ],
  },
  {
    slug: "passport-photo-india",
    title: "Passport Photo Size in India – Dimensions and Printing",
    updated: "2026-12-17",
    description:
      "Check the photo size your form asks for, convert mm to pixels and print at actual size. Learn when to use a single JPG or a sheet of passport photos.",
    shortcuts: [
      [
        "/resize-image/3-5x4-5-cm",
        "Resize to 35 × 45 mm if your form asks for it",
      ],
      ["/passport-sheet", "Arrange a 4 × 6 inch or A4 print sheet"],
    ],
    tools: ["passport-sheet", "resize-image", "white-background"],
    exams: ["passport", "neet-ug"],
    sections: [
      [
        "Which passport photo size does your form require?",
        "The term ‘passport-size’ can mean different things on a school form, an exam application and a passport application. For Passport Seva, check the current instructions for your service and applicant category to see whether staff take the photo at your appointment or you need to supply one. If you need a print or a digital file, confirm its dimensions, background and head framing before cropping. Choose a preset only when it matches those instructions.",
      ],
      [
        "Convert a 35 × 45 mm photo to pixels",
        "If the form asks for 35 × 45 mm, set the width to 3.5 cm and the height to 4.5 cm. At 300 DPI that gives 413 × 531 pixels. At 200 DPI it gives 276 × 354 pixels. To check the width yourself, divide 35 by 25.4 to get inches, multiply by the requested DPI and round once. If your form gives pixel dimensions directly, enter those in the resizer. For a print, measure the finished photo after trimming.",
      ],
      [
        "Get the portrait right first",
        "Use a focused photograph with even lighting and enough space around the head for a deliberate crop. If the background needs correction, inspect the edges of hair, ears and shoulders after editing. Replacing a background should not reshape the face or remove important details. A camera retake can be preferable when the source is blurred or heavily shadowed. Follow the application’s own rules about expression, accessories and digital alterations. General printing advice cannot replace those rules, and the site cannot judge identity or certify the picture.",
      ],
      [
        "Build a sheet without changing each photo",
        "Set the individual photo dimensions before choosing the paper layout. A 4 × 6 inch sheet is a paper size, not a 4 × 6 centimetre photograph. Likewise, a 5 cm square is not exactly two inches: two inches equals 5.08 cm. Choose the correct units and leave space for cutting where needed. Preview the number of copies and check whether any fall close to a printer’s non-printable margins. Save the single-photo original as well as the arranged sheet, because an upload field usually needs one image rather than a page of copies.",
      ],
      [
        "Measure the first print",
        "Print one trial sheet using Actual size or 100% and disable automatic fit-to-page scaling. Measure the photograph’s width and height with a ruler, then compare the printed colours and facial detail with the screen preview. Printer settings, paper and ink can change the appearance; choosing a density label alone does not guarantee a good print. Allow the print to dry before trimming along the cut guides. If the office asks for a different size later, regenerate the sheet from the original photograph instead of scanning a previously printed and cut copy.",
      ],
    ],
  },
  {
    slug: "white-application-background",
    title: "How to make a white background for an application photo",
    updated: "2026-12-17",
    description:
      "Choose between light-background cleanup and person segmentation, then inspect the edges for lost hair or altered features.",
    tools: ["white-background", "remove-background", "crop-image"],
    exams: ["neet-ug", "jee-main"],
    sections: [
      [
        "Check whether editing is allowed",
        "Check the application’s photo rules before replacing a background, especially for identity checks. For NEET UG and JEE Main, read the current NTA bulletin for restrictions on digital editing. If the instructions are unclear or require a fresh photograph, retake the photo against a plain wall in the specified colour. For a live photo, use the camera prompt in the application. Keep an untouched original of any photo you edit.",
      ],
      [
        "Use light-background cleanup for a simple scene",
        "The white-background tool follows similar colours connected to the image border. It works best when the paper or wall is already plain and light. Start with a modest tolerance and increase it while watching the background and subject boundary. A patterned wall or strong shadow may not clean evenly. Pale clothing connected to the border can also be affected, so inspect the shoulders carefully. This colour-based method does not understand which pixels belong to a person; stop if it begins removing useful parts of the photograph.",
      ],
      [
        "Use segmentation carefully",
        "The background-removal tool estimates a person’s outline using a model running in the browser. It can help with more complex surroundings but may miss fine hair, glasses or gaps near shoulders. Compare the cutout against both light and darker backgrounds to expose halos. Adjust edge softness or cutout size gradually instead of accepting the first result. A transparent preview is not automatically a white JPEG: select the intended output background and format. JPEG cannot store transparency, while PNG and WebP can retain it when selected.",
      ],
      [
        "Inspect before resizing",
        "Look closely around hair, ears, glasses, collar and shoulders. Make sure the edit has not changed facial features or left fragments of the old wall beside the head. If the boundary is unreliable, a new photograph in even light may take less time than repeated adjustments. Finish background work before the final crop and resize so that you do not repeatedly resample a small export. Check the downloaded image’s dimensions and bytes after compression, because background editing does not set the application’s required upload limits. Upload the saved result rather than a screenshot, and review the receiving portal’s preview before submitting.",
      ],
    ],
  },
].map((article) => ({
  ...article,
  sections: [...article.sections, ...(guideExtras[article.slug] ?? [])],
  published: article.published ?? "2026-12-04",
  updated: "2026-12-21",
  publisher: "MyDocPro",
}));

export function relatedArticles(toolId) {
  return articles
    .filter((article) => article.tools.includes(toolId))
    .slice(0, 3);
}
