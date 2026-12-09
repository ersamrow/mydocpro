// Product-specific answers shared by visible content and FAQ structured data.
export const toolAnswers = {
  "compress-image": {
    question: "How do I compress a photo to 20 KB or 50 KB for an online form?",
    answer:
      "Select your photo, choose the 20 KB or 50 KB preset, and process it to download a smaller JPG. MyDocPro works in your browser without uploading the photo. Compression may reduce pixel dimensions to meet the maximum size. If your form requires exact width and height, use Resize image with a KB limit instead.",
    links: [
      ["/resize-image", "Set exact photo dimensions and a KB limit"],
      [
        "/guides/photo-under-20kb-50kb",
        "Check photo size, dimensions and clarity",
      ],
    ],
  },
  "resize-image": {
    question: "How do I resize a photo in pixels and KB for an online form?",
    answer:
      "Choose Pixels, enter the required width and height, select an accepted output format, then enter Max size (KB, optional). MyDocPro keeps those exact pixel dimensions while trying to meet the file-size limit. If that is impossible, it reports an error instead of shrinking the dimensions. For cm or mm, set the required DPI too.",
    links: [
      ["/guides/dpi-pixels-cm", "Understand pixels, centimetres and DPI"],
      ["/compress-image", "Compress when smaller dimensions are allowed"],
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
