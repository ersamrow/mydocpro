// Editorial scaffolds: publish/index only after checking a current official notice.
export const examScaffolds = [
  [
    "cuet-ug",
    "CUET UG",
    "National Testing Agency (NTA)",
    "https://cuet.nta.nic.in/",
  ],
  [
    "gate",
    "GATE",
    "Organising institute for the relevant GATE cycle",
    "https://gate2027.iitm.ac.in/",
  ],
  [
    "nda",
    "NDA",
    "Union Public Service Commission (UPSC)",
    "https://upsc.gov.in/",
  ],
  [
    "ctet",
    "CTET",
    "Central Board of Secondary Education (CBSE)",
    "https://ctet.nic.in/",
  ],
  ["sbi-po", "SBI PO", "State Bank of India", "https://sbi.co.in/web/careers"],
  [
    "passport",
    "Passport Seva",
    "Ministry of External Affairs",
    "https://www.passportindia.gov.in/",
  ],
  [
    "pan-card",
    "PAN card",
    "Income Tax Department",
    "https://www.incometax.gov.in/",
  ],
  [
    "mpsc",
    "Maharashtra PSC",
    "Maharashtra Public Service Commission",
    "https://mpsc.gov.in/",
  ],
].map(([slug, shortName, conductingBody, officialSite]) => {
  return {
    slug,
    shortName,
    name: shortName,
    conductingBody,
    officialSite,
    scaffold: true,
    lastVerified: null,
    updated: "2026-12-17",
    title: `${shortName} document upload checklist | MyDocPro`,
    metaDescription: `Find the official ${shortName} website and learn how to check file formats, dimensions and size limits before preparing your documents.`,
    h1: `${shortName} document upload checklist`,
    intro: `Keep the ${shortName} application open while you prepare your files. Enter the dimensions and file size from each upload field in the custom resizer.`,
    documents: [],
    livePhoto: {
      required: null,
      note: "Check whether the form asks you to open a camera, select an image file or do both. A saved photo cannot replace a live capture.",
    },
    steps: [
      "Open the current official application instructions and identify your application route.",
      "Record each field’s format, dimensions and minimum and maximum file size before editing.",
      "Keep an original, prepare a separate export and inspect it at actual size.",
      "Check the downloaded file against the portal instructions before submission.",
    ],
    rejectionReasons: [
      "Selecting a different document in the upload picker.",
      "Clipping text or strokes when cropping.",
      "Submitting an unreadable export without inspecting the downloaded file.",
    ],
    faqs: [
      {
        question: `What file size does ${shortName} require?`,
        answer:
          "Check each upload field for its minimum and maximum size. Confirm whether the limit is in KB or MB, then compare the downloaded file with both limits.",
      },
      {
        question: "Can I use the dimensions from another application?",
        answer:
          "Do not transfer requirements between application routes. Read the specific field instructions and retain a copy of the notice you followed.",
      },
      {
        question: "Should I prepare a saved photo or use a camera?",
        answer:
          "Use the camera when the application asks for live capture. If it also requests an upload, prepare a separate image in the listed format.",
      },
      {
        question: "How do I set a custom size?",
        answer:
          "Open the resizer and select the same units as the form. Enter the width and height, then set a maximum KB limit if the form gives one.",
      },
      {
        question: "How can I report a missing instruction?",
        answer:
          "Send the official notice URL and section heading through Contact. Do not send your identity documents or signature.",
      },
    ],
    sources: [{ label: `${shortName} official website`, url: officialSite }],
  };
});
