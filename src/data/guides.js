export const articles = [
  {
    slug: "exam-photo-rejected",
    title: "Why was my exam photo rejected? 10 common reasons and fixes",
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
        "Record which setting you changed and compare the new export with the previous file. If dimensions were wrong, correct those before judging file size. If the face is unclear, improve the original rather than repeatedly recompressing the damaged result. After a successful upload, check the portal preview and any confirmation screen. Do not assume an accepted file picker means final approval. TODO(verify): current NEET and JEE capture, framing and text-strip rules — https://neet.nta.nic.in/ and https://jeemain.nta.nic.in/ . For an unexplained rejection, use the official help channel and quote the error without sharing your credentials.",
      ],
    ],
  },
  {
    slug: "photo-under-20kb-50kb",
    title:
      "How to reduce a photo to under 20 KB or 50 KB without it looking blurry",
    description:
      "Balance pixel dimensions and JPEG quality, and recognise when a small upload target cannot preserve enough detail.",
    tools: ["compress-image", "resize-image", "crop-image"],
    exams: ["ssc", "ibps"],
    sections: [
      [
        "Why is a photo under 50 KB still rejected for its dimensions?",
        "A file-size limit and a dimension requirement are separate checks. A photo can be under 50 KB but still have the wrong width, height or aspect ratio. Start from the original in Resize image, enter the required pixel dimensions and maximum KB, and choose a permitted format. The resizer keeps those dimensions and reports an error if the limit cannot be met. Check the actual downloaded file rather than relying on its filename or preview.",
      ],
      [
        "Understand what the target measures",
        "A KB limit measures the encoded file, not the number of pixels and not its physical printed size. Two photographs with equal dimensions can have very different file sizes: hair, foliage, shadows and sensor noise need more information than a plain background. The 20 KB and 50 KB figures here are examples of compression targets, not a claim that any particular examination uses them. Read both the minimum and maximum values in your own upload instructions before preparing the file.",
      ],
      [
        "Crop and size before compression",
        "Work from the camera original. Remove irrelevant surroundings with a deliberate crop, but retain every part of the subject the application asks to see. If exact pixel dimensions are specified, use Resize image with those dimensions and an optional maximum KB. If only a maximum width is needed, the general compressor can reduce width as well as quality. This distinction matters: a smaller file is not useful when the compressor also takes it below the portal’s minimum resolution. Keep the downloaded width and height beside the byte count while checking the result.",
      ],
      [
        "Lower quality gradually",
        "JPEG reduces file size by discarding some image information. Stronger compression can create blocks in flat areas and ringing around high-contrast edges such as hair and glasses. Start from a clear source with a simple background and reduce quality only as far as necessary. Review the eyes, nose and mouth at actual size and at a moderate enlargement. Repeatedly saving an already compressed JPEG adds avoidable loss, so make each new attempt from the original. PNG is useful for crisp graphics but can be much larger for photographs; a PNG quality slider cannot be treated like a JPEG quality control.",
      ],
      [
        "Know when to stop",
        "There is no setting that guarantees every photo will fit 20 KB without visible loss. If a target fails at required dimensions, retaking the photo in better light can reduce noise and improve compressibility. Do not blur facial features to make the number smaller. Check the final downloaded file, including its format, dimensions and any minimum size. TODO(verify): current SSC and IBPS document-specific upload ranges — https://ssc.gov.in/ and https://www.ibps.in/ . If the rules conflict, ask the receiving organisation rather than silently changing required dimensions.",
      ],
    ],
  },
  {
    slug: "photo-vs-signature",
    title: "Photo vs signature upload rules: what is usually different",
    description:
      "Prepare portraits and handwritten signatures as separate documents, preserving facial detail and complete pen strokes.",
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
        "Open both exports side by side and match each to its own checklist. Check the actual format as well as the filename extension, and inspect the signature at the size that will be submitted. Keep photographs, signatures and declarations separate unless the official instructions explicitly ask for a combined sheet. TODO(verify): current UPSC and IBPS pen-colour, handwriting, live-photo and document-specific size requirements — https://upsc.gov.in/ and https://www.ibps.in/ . Acceptance remains the receiving organisation’s decision; a local format check cannot establish that the handwriting belongs to the applicant or that a portrait satisfies every visual rule.",
      ],
    ],
  },
  {
    slug: "dpi-pixels-cm",
    title: "DPI, pixels and cm explained for online form uploads",
    description:
      "Convert physical dimensions into pixels and distinguish image resolution, print density and encoded file size.",
    tools: ["cm-to-pixels", "resize-image", "passport-sheet"],
    exams: ["neet-ug"],
    sections: [
      [
        "Three measurements answer different questions",
        "Pixels describe the grid of coloured samples in an image. Centimetres describe a physical length on paper. DPI describes a density used when mapping an image to that physical length. A file-size limit in KB describes the encoded data stored on disk. None of these measurements alone specifies the others. A photograph can have the right printed dimensions yet too few pixels for a clear print, or the right pixels while its encoded file remains too large for an upload.",
      ],
      [
        "Use the conversion deliberately",
        "The conversion is pixels = centimetres ÷ 2.54 × DPI, rounded to a whole pixel. For example, 3.5 cm at 300 DPI becomes about 413 pixels, and 4.5 cm becomes about 531 pixels. These are arithmetic examples rather than application requirements. If a form gives width and height in pixels, enter those values directly. If it gives physical dimensions and density, calculate both sides using the same density. Reversing width and height changes the orientation even though the same two numbers appear in the settings.",
      ],
      [
        "Metadata is not new image detail",
        "Changing a density label does not add information to the photograph. Resampling to more pixels can smooth the display but cannot recover a face that was out of focus. Similarly, a larger DPI number can make the encoded output larger if the tool recalculates dimensions from centimetres. MyDocPro writes selected print-density metadata to JPEG and PNG output; WebP does not carry that setting here. The receiving software may ignore metadata and use its own placement dimensions. Check the pixel grid when the upload specification uses pixels.",
      ],
      [
        "Test print and upload separately",
        "For paper, print at Actual size or 100% and measure one photograph with a ruler. Fit-to-page can enlarge a small image across the sheet. For an online upload, check actual width, height, format and byte size in the exported file. Do not use a screenshot of the preview because screen scaling can change the pixel dimensions. TODO(verify): whether the current NEET notice specifies physical dimensions, pixels or density for each attachment — https://neet.nta.nic.in/ . Keep the original camera image and the final export separate so that a later requirement change does not force you to enlarge an already reduced copy.",
      ],
    ],
  },
  {
    slug: "scan-signature-phone",
    title: "How to scan a signature on your phone so it stays readable",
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
        "The cleaner changes the paper appearance; use Resize image separately when a form specifies width, height or a file-size range. Choose the actual accepted format and download the result instead of taking a screenshot. Open the download and confirm that it still contains the entire signature and meets both minimum and maximum limits. TODO(verify): current RRB NTPC and UPSC signature ink, handwriting, dimensions and KB rules — https://rrb.indianrailways.gov.in/ and https://upsc.gov.in/ . This workflow prepares a scanned signature image. It does not create a cryptographic digital signature or guarantee that a particular office will accept the document.",
      ],
    ],
  },
  {
    slug: "pdf-government-size-limits",
    title: "How to merge or compress PDFs for portals with size limits",
    description:
      "Build an ordered document bundle, reduce unnecessary image data and check pages, text and file size before uploading.",
    tools: ["merge-pdf", "compress-pdf", "split-pdf"],
    exams: ["rrb-ntpc"],
    sections: [
      [
        "Plan the bundle before merging",
        "Read whether the portal expects one combined document or separate attachments. A single upload field does not necessarily mean every supporting document belongs in it. List the required pages in reading order and remove accidental duplicate scans. Keep source documents unchanged in a separate folder. If the instructions prescribe a naming convention, apply it to the finished export. TODO(verify): current RRB certificate attachment type and size limits — https://rrb.indianrailways.gov.in/ . Other government portals can use entirely different limits and document categories.",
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
    title:
      "Passport-size photo in India: dimensions, background and printing at home",
    description:
      "Choose dimensions from the receiving instructions, prepare a clean portrait and test a photo sheet at actual print size.",
    tools: ["passport-sheet", "resize-image", "white-background"],
    exams: ["passport", "neet-ug"],
    sections: [
      [
        "Start with the destination",
        "Passport-size is an everyday description, not a complete specification. A passport application, exam registration, school record and printed identity card need not use the same photograph. Identify whether you are preparing a digital upload, a physical print or a sheet of repeated copies. Read the current instructions for that destination before cropping. TODO(verify): current Passport Seva dimensions, background, head framing and photo capture arrangements for the relevant service and applicant category — https://www.passportindia.gov.in/ . Do not treat a printing preset as evidence of official acceptance.",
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
    description:
      "Choose between light-background cleanup and person segmentation, then inspect the edges for lost hair or altered features.",
    tools: ["white-background", "remove-background", "crop-image"],
    exams: ["neet-ug", "jee-main"],
    sections: [
      [
        "Check whether editing is allowed",
        "A technically white background does not establish compliance with an application’s photo rules. Read the receiving instructions before replacing anything, especially when the photograph is used for identity checks. TODO(verify): current NEET and JEE restrictions on background replacement and digital alteration — https://neet.nta.nic.in/ and https://jeemain.nta.nic.in/ . If the instructions require a fresh camera photo or prohibit the edit you need, retake the photograph against a suitable wall. Keep an untouched original so you can compare the result or return to the source.",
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
  published: "2026-12-04",
  updated: "2026-12-04",
  author: "{{OWNER_NAME}}",
}));

export function relatedArticles(toolId) {
  return articles
    .filter((article) => article.tools.includes(toolId))
    .slice(0, 3);
}
