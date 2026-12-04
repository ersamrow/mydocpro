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
    "https://gate2026.iitg.ac.in/",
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
  const pending = `TODO(verify): current ${shortName} notice, document types, formats, minimum/maximum KB, dimensions, background, capture and signature rules — ${officialSite}`;
  return {
    slug,
    shortName,
    name: shortName,
    conductingBody,
    officialSite,
    scaffold: true,
    lastVerified: null,
    updated: "2026-12-04",
    title: `${shortName} upload requirements — verification draft | MyDocPro`,
    metaDescription: `Unverified editorial checklist for ${shortName}. Find the official source and the requirements still to check before preparing application documents.`,
    h1: `${shortName}: upload requirements to verify`,
    intro: `This ${shortName} checklist is an unpublished-requirements scaffold. It does not provide an official preset. ${pending}`,
    documents: [
      {
        type: "photo",
        label: "Document types awaiting confirmation",
        format: "TODO(verify)",
        minKB: null,
        maxKB: null,
        dimensions: null,
        rules: [pending],
      },
    ],
    livePhoto: {
      required: false,
      note: `TODO(verify): whether ${shortName} requires live capture or a saved upload — ${officialSite}`,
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
        answer: pending,
      },
      {
        question: "Can I use the dimensions from another application?",
        answer:
          "Do not transfer requirements between application routes. Read the specific field instructions and retain a copy of the notice you followed.",
      },
      {
        question: "Should I prepare a saved photo or use a camera?",
        answer: `TODO(verify): current live capture instructions — ${officialSite}`,
      },
      {
        question: "Can I edit my files while this checklist is unfinished?",
        answer:
          "Yes. Use the custom resize tool with values you read directly from the official form. This draft intentionally does not supply numeric defaults for the application.",
      },
      {
        question: "How can I report a missing instruction?",
        answer:
          "Send the official notice URL and section heading through Contact. Do not send your identity documents or signature.",
      },
    ],
    sources: [{ label: `${shortName} official website`, url: officialSite }],
    verificationTodo: pending,
  };
});
