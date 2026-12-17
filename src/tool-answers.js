// Product-specific answers shared by visible content and FAQ structured data.
export const toolAnswers = {
  "compress-image": {
    question: "How do I compress an image to 100 KB for an online form?",
    answer:
      "Select the original photo, choose 100 KB under Maximum size and process the image. Download the JPG and check its width and height. MyDocPro targets at most 97,000 bytes and may reduce the pixel dimensions. For a form that specifies exact dimensions, use Resize image with a 100 KB limit.",
    links: [
      ["/resize-image", "Set exact photo dimensions and a KB limit"],
      [
        "/guides/photo-under-20kb-50kb",
        "Choose a size limit and check photo clarity",
      ],
    ],
  },
  "resize-image": {
    question: "How do I resize an image in cm and KB together?",
    answer:
      "Choose Centimetres, enter the width and height and set the required DPI. For a 2.5 × 3.5 cm JPG with a 50 KB limit at 300 DPI, use 2.5 for width, 3.5 for height and 50 for Max size (KB). Check that the result is 295 × 413 pixels. If the image cannot fit the limit, the resizer reports an error and keeps the dimensions you chose.",
    links: [
      ["/resize-image?preset=2-5x3-5-cm", "Set 2.5 × 3.5 cm at 300 DPI"],
      ["/resize-image?preset=2x4-5-cm", "Set 2 × 4.5 cm at 300 DPI"],
      ["/cm-to-pixels", "Compare photo sizes at 200 and 300 DPI"],
    ],
  },
  "organize-pdf": {
    question: "How do I reorder PDF pages and remove a blank page?",
    answer:
      "Use the thumbnails or enter the original page numbers in Pages in output order. If a four-page scan has the cover last and a blank second page, enter 4, 1, 3. The new PDF starts with the cover and skips the blank page. Rotate any sideways pages, then check that the download has three pages.",
    links: [
      ["/merge-pdf", "Add pages from another PDF or photo"],
      ["/split-pdf", "Save selected pages as separate PDFs"],
    ],
  },
  "compress-pdf": {
    question: "Can I compress a scanned PDF to 200 KB without uploading it?",
    answer:
      "Choose your PDF and select the 200 KB target. MyDocPro processes the document locally and searches image quality and resolution settings for a smaller file. Some scans cannot fit 200 KB while remaining readable. Check the reported size, page count, small text and stamps before submitting; a selected target is not a guaranteed result.",
    links: [
      [
        "/guides/pdf-government-size-limits",
        "Check a PDF against an upload limit",
      ],
      ["/split-pdf", "Extract only the required PDF pages"],
    ],
  },
  signature: {
    question: "How do I clean a scanned signature on a white background?",
    answer:
      "Choose a clear scan or photo of your signature on plain white paper. Adjust White threshold gradually and compare the preview with the original so faint strokes remain visible. Download the cleaned image, then resize it separately if your form specifies dimensions and a KB limit. This cleaner produces a white background, not transparency.",
    links: [
      ["/crop-image", "Crop excess paper around a signature"],
      ["/resize-image", "Set signature dimensions and maximum KB"],
      ["/exam-photo/ssc", "Check SSC signature size and prepare a JPG"],
    ],
  },
  "join-images": {
    question: "How do I put Aadhaar front and back on one A4 PDF page?",
    answer:
      "Add images of the front and back, put them in the correct order, and choose the Aadhaar front + back preset. Select A4 PDF as the output format, adjust width and margins, then download. Processing stays in your browser. Check that both sides are readable and use separate files if the destination has separate upload fields.",
    links: [
      ["/crop-image", "Crop empty margins before joining images"],
      ["/merge-pdf", "Combine existing PDFs and images instead"],
    ],
  },
  "merge-pdf": {
    question:
      "How do I combine JPG and PDF files into one PDF without uploading?",
    answer:
      "Select your PDFs and JPG images together, arrange their page thumbnails, then merge and download one PDF. MyDocPro processes the files in your browser. Existing PDF pages keep their page sizes; each image becomes an A4 page. For example, a two-page PDF plus one JPG produces three pages when you keep every page.",
    links: [
      ["/join-images", "Put two images together on one A4 page"],
      ["/compress-pdf", "Check a size target after merging PDFs"],
    ],
  },
  "name-date": {
    question:
      "How do I add a name and date below a photo for an application form?",
    answer:
      "Choose your photo, enter the requested name and date, and select the date format required by the form. MyDocPro adds a white text strip below the photo. Add it before the final resize because the strip changes the image dimensions. Check spelling and readability, and use a strip only when the form permits or requires it.",
    links: [
      ["/resize-image", "Resize the complete photo and text strip"],
      ["/guides/exam-photo-rejected", "Check common photo rejection reasons"],
    ],
  },
};
