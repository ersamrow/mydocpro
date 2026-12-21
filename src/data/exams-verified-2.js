// Exam records checked against official documents on 2026-12-21.
// Every number below was read from the linked official notice or portal page.
// Where a notice gives no pixel size, none is invented; sizes MyDocPro picks
// inside an official range are labelled as such in dimensionsNote.
const verifiedOn = "2026-12-21";
const jpg = (type, label, minKB, maxKB, rules, options = {}) => ({
  type,
  label,
  format: "JPG",
  minKB,
  maxKB,
  rules,
  ...options,
});
const faq = (question, answer) => ({ question, answer });
const source = (label, url) => ({ label, url });
const privateFiles = faq(
  "Where are my files processed?",
  "MyDocPro resizes the file in your browser for free. Download the result to your device and submit it yourself through the official application.",
);

export const verifiedAdditions = [
  {
    slug: "cuet-ug",
    name: "Common University Entrance Test (Undergraduate)",
    shortName: "CUET UG",
    conductingBody: "National Testing Agency (NTA)",
    officialSite: "https://cuet.nta.nic.in/",
    lastVerified: verifiedOn,
    title: "CUET UG 2026 Photo & Signature Size – Resize Free | MyDocPro",
    metaDescription:
      "Prepare the CUET UG 2026 photo (10–200 KB) and signature (10–50 KB) as JPG files in your browser. Preview the result and download free without uploading files.",
    h1: "CUET UG Photo & Signature Resizer",
    intro:
      "These presets follow the CUET (UG) 2026 Information Bulletin. Prepare the scanned photo and signature separately from the live photo captured in the application form. For a later cycle, read the new bulletin first.",
    documents: [
      jpg("photo", "Passport photo", 10, 200, [
        "Use a recent colour passport-size photo against a white background.",
        "Your face should fill 80% of the image, including both ears, without a mask.",
      ]),
      jpg("signature", "Signature", 10, 50, [
        "Scan your own signature as a clear JPG or JPEG. Dark ink on plain white paper keeps thin strokes readable.",
      ]),
    ],
    livePhoto: {
      required: true,
      note: "The bulletin asks for a live photograph during the application as well as a scanned passport-size photo.",
      tips: [
        "Switch on your camera or connect a webcam. If your device has none, scan the portal QR code with a phone or tablet.",
        "Use a light-coloured background with even lighting, and show 80% of your face including ears, without a mask.",
      ],
    },
    steps: [
      "Choose the photo or signature preset.",
      "Open your original scan and keep the whole face or signature inside the crop.",
      "Export the JPG and read the size check, then enlarge the preview to check fine strokes.",
      "Download each file and select it in its matching field. Complete the live photo step separately.",
    ],
    rejectionReasons: [
      "The photo is a mask-wearing, cropped-ear or heavily edited image.",
      "The signature file is above 50 KB or has faded strokes.",
      "The signature is selected in the photograph field.",
    ],
    notes: [
      "The bulletin does not state pixel dimensions for either file, so MyDocPro only controls format and file size.",
      "The bulletin also asks you to bring a photo matching your upload to the exam centre. Check the admit card instructions for details.",
    ],
    faqs: [
      faq(
        "What is the CUET UG photo size?",
        "The 2026 bulletin asks for a JPG or JPEG between 10 and 200 KB, in colour, against a white background.",
      ),
      faq(
        "What is the CUET UG signature size?",
        "A JPG or JPEG between 10 and 50 KB. Older guides quoting a different range refer to earlier cycles.",
      ),
      faq(
        "Does CUET UG ask for pixel dimensions?",
        "The 2026 bulletin does not give pixel dimensions for the photo or signature. Follow any limit shown beside the upload field.",
      ),
      faq(
        "Do I also need a live photo?",
        "Yes. The application captures a live photograph in addition to the uploaded passport-size photo.",
      ),
      privateFiles,
    ],
    sources: [
      source(
        "CUET (UG) 2026 Information Bulletin, page 9, scanned image upload",
        "https://cdnbbsr.s3waas.gov.in/s3d1a21da7bca4abff8b0b61b87597de73/uploads/2026/01/202601031633478370.pdf#page=9",
      ),
      source("CUET UG official website", "https://cuet.nta.nic.in/"),
    ],
  },
  {
    slug: "gate",
    name: "Graduate Aptitude Test in Engineering 2027",
    shortName: "GATE",
    conductingBody: "Indian Institute of Technology Madras (GATE 2027)",
    officialSite: "https://gate2027.iitm.ac.in/",
    lastVerified: verifiedOn,
    title: "GATE 2027 Photo & Signature Size – Resize Free | MyDocPro",
    metaDescription:
      "Resize your GATE 2027 photograph (5–600 KB, 200×260 to 530×690 px) and signature (3–300 KB) in your browser. Preview and download free without uploading files.",
    h1: "GATE Photo & Signature Resizer",
    intro:
      "GATE publishes pixel ranges and aspect ratios rather than one fixed size. MyDocPro exports a size inside each official range; check the official photo and signature page for your cycle.",
    documents: [
      jpg(
        "photo",
        "Photograph",
        5,
        600,
        [
          "Use a passport-size portrait, 3.5 cm wide by 4.5 cm high, with a plain white background and no other objects or people.",
          "Show a frontal view with forehead, eyes, nose and chin visible. Caps, hats and coloured glasses are not allowed.",
        ],
        {
          widthPx: 350,
          heightPx: 450,
          dimensionsNote:
            "GATE allows 200 × 260 to 530 × 690 pixels with an aspect ratio of 0.66 to 0.89. MyDocPro uses 350 × 450 inside that range.",
        },
      ),
      jpg(
        "signature",
        "Signature",
        3,
        300,
        [
          "Sign in black or dark blue ink. Only the applicant may sign.",
          "Crop so the height to width ratio is 1 : R with R between 2.75 and 3.75.",
        ],
        {
          widthPx: 450,
          heightPx: 140,
          dimensionsNote:
            "GATE allows 250 × 80 to 580 × 180 pixels. MyDocPro uses 450 × 140 inside that range.",
        },
      ),
    ],
    livePhoto: {
      required: null,
      note: "The photograph and signature page lists no live-capture rule. Check the current application instructions for any camera step.",
    },
    steps: [
      "Choose the photograph or signature preset.",
      "Crop the portrait or signature to the shape described by the official page.",
      "Export the JPG and read the size check.",
      "Download and upload each file in its own field on the GATE portal.",
    ],
    rejectionReasons: [
      "The photo is outside the allowed pixel range or aspect ratio.",
      "The background is not plain white or another person appears in the frame.",
      "The signature is not the applicant's own or is in the wrong ink colour.",
    ],
    faqs: [
      faq(
        "What size is the GATE 2027 photograph?",
        "A JPG or JPEG between 5 and 600 KB and between 200 × 260 and 530 × 690 pixels, with an aspect ratio of 0.66 to 0.89.",
      ),
      faq(
        "What size is the GATE 2027 signature?",
        "A JPG or JPEG between 3 and 300 KB and between 250 × 80 and 580 × 180 pixels.",
      ),
      faq(
        "Why does MyDocPro export 350 × 450 pixels?",
        "GATE gives a range, not one size. 350 × 450 lies inside it and matches the passport photo shape. Change the size in the custom resizer if you prefer another value in the range.",
      ),
      privateFiles,
    ],
    sources: [
      source(
        "GATE 2027 photograph and signature requirements",
        "https://gate2027.iitm.ac.in/photograph_and_signature",
      ),
    ],
  },
  {
    slug: "nda",
    name: "National Defence Academy and Naval Academy Examination",
    shortName: "NDA",
    conductingBody: "Union Public Service Commission (UPSC)",
    officialSite: "https://upsc.gov.in/",
    lastVerified: verifiedOn,
    title: "NDA Photo & Signature Size 2027 – Resize Free | MyDocPro",
    metaDescription:
      "Prepare the UPSC NDA & NA (I) 2027 photo (20–200 KB) and triple signature (20–100 KB) as JPG files in your browser. Free, with no sign-up or upload.",
    h1: "NDA Photo & Signature Resizer",
    intro:
      "The NDA & NA (I) 2027 notice sends applicants to the UPSC portal instructions for upload sizes. These presets follow those instructions: a photo and a single image of three signatures.",
    documents: [
      jpg(
        "photo",
        "Photo",
        20,
        200,
        [
          "Use a recent colour photo with a plain white background. The face must cover at least 75% of the photo, with both ears visible.",
          "Keep your eyes open with a natural expression. Dark glasses, uniforms and shadows are not accepted. Do not sign the photo.",
          "Save the file as photo.jpg.",
        ],
        { filename: "photo.jpg" },
      ),
      jpg(
        "signature",
        "Signature (three times)",
        20,
        100,
        [
          "Sign your own signature three times, one below the other, in black ink on plain white paper with no lines or colours.",
          "The image must contain exactly three signatures and be correctly oriented. Save it as signature.jpg.",
        ],
        {
          filename: "signature.jpg",
          dimensionsNote:
            "UPSC gives a 350–500 pixel range without naming an axis. MyDocPro keeps both sides in that range.",
        },
      ),
    ],
    livePhoto: {
      required: true,
      note: "The notice requires a live photograph captured in the application. It is matched with the uploaded photo, and a mismatch blocks the application.",
      tips: [
        "Use your webcam or scan the portal QR code with a phone.",
        "Use even light and a plain background and look straight at the camera.",
      ],
    },
    steps: [
      "Choose the photo or signature preset.",
      "Open the original and keep the whole face or all three signatures inside the crop.",
      "Export the JPG and read the size check.",
      "Download and upload each file in its own field. Complete the live photo step separately.",
    ],
    rejectionReasons: [
      "The signature image has two or four signatures instead of three.",
      "The photo has a dark background, uniform or hidden eyes.",
      "A file is saved under the wrong name or placed in the wrong field.",
    ],
    notes: [
      "UPSC states that applications with signature files outside the prescribed specification will be rejected.",
      "These sizes come from the portal's general instructions for UPSC applications, which the NDA notice points to. Re-read them for later notices.",
    ],
    faqs: [
      faq(
        "What is the NDA photo size?",
        "A colour JPG between 20 and 200 KB with a plain white background and the face covering at least 75%.",
      ),
      faq(
        "What is the NDA signature size?",
        "A JPG between 20 and 100 KB showing exactly three signatures, with image dimensions in the 350–500 pixel range.",
      ),
      faq(
        "Do I still need a live photo?",
        "Yes. The notice requires a live photograph captured in the application.",
      ),
      privateFiles,
    ],
    sources: [
      source(
        "UPSC NDA & NA (I) 2027 notice, notes 2 to 4",
        "https://www.upsc.gov.in/uploads/2026/09/Notif-NDANA-I-27-Engl-02122027.pdf",
      ),
      source(
        "UPSC online application photo and signature upload instructions",
        "https://upsconline.nic.in/caf/assets/PDF/instruction-photo-signature-upload-upsc.pdf",
      ),
    ],
  },
  {
    slug: "ctet",
    name: "Central Teacher Eligibility Test",
    shortName: "CTET",
    conductingBody: "Central Board of Secondary Education (CBSE)",
    officialSite: "https://ctet.nic.in/",
    lastVerified: verifiedOn,
    title: "CTET Photo & Signature Size – Resize Free | MyDocPro",
    metaDescription:
      "Resize your CTET photograph (10–100 KB, 3.5 × 4.5 cm) and signature (3–30 KB, 3.5 × 1.5 cm) as JPG files in your browser. Free and private.",
    h1: "CTET Photo & Signature Resizer",
    intro:
      "These presets follow the CTET September 2026 Information Bulletin. Uploading a scanned photo and signature is mandatory. Check the newest bulletin before reusing them for a later session.",
    documents: [
      jpg(
        "photo",
        "Photograph",
        10,
        100,
        [
          "Upload your latest photograph. CBSE matches it with the candidate appearing at the exam.",
        ],
        { physicalSize: "3.5 cm wide × 4.5 cm high" },
      ),
      jpg(
        "signature",
        "Signature",
        3,
        30,
        ["Scan your own signature clearly as a JPG or JPEG."],
        { physicalSize: "3.5 cm long × 1.5 cm high" },
      ),
    ],
    livePhoto: {
      required: null,
      note: "The bulletin describes only a scanned photograph and signature. Follow the camera prompts if the portal shows any.",
    },
    steps: [
      "Choose the photograph or signature preset.",
      "Crop to the stated shape: 3.5 × 4.5 cm for the photo and 3.5 × 1.5 cm for the signature.",
      "Export the JPG and read the size check.",
      "Download and upload each file in its own field.",
    ],
    rejectionReasons: [
      "The signature is below 3 KB or above 30 KB.",
      "The photograph is old and does not match your appearance at the centre.",
      "The signature crop is the wrong shape and gets clipped.",
    ],
    notes: [
      "The bulletin states sizes in centimetres and gives no pixel dimensions or background colour.",
    ],
    faqs: [
      faq(
        "What is the CTET photo size?",
        "A JPG or JPEG between 10 and 100 KB, 3.5 cm wide and 4.5 cm high.",
      ),
      faq(
        "What is the CTET signature size?",
        "A JPG or JPEG between 3 and 30 KB, 3.5 cm long and 1.5 cm high.",
      ),
      faq(
        "Are photo and signature mandatory?",
        "Yes. The bulletin says uploading a scanned photograph and signature is mandatory.",
      ),
      privateFiles,
    ],
    sources: [
      source(
        "CTET September 2026 Information Bulletin, scanned photo and signature",
        "https://cdnbbsr.s3waas.gov.in/s3443dec3062d0286986e21dc0631734c9/uploads/2026/05/202605111250310617.pdf",
      ),
      source("CTET official website", "https://ctet.nic.in/"),
    ],
  },
  {
    slug: "sbi-po",
    name: "State Bank of India Probationary Officer",
    shortName: "SBI PO",
    conductingBody: "State Bank of India (SBI)",
    officialSite: "https://sbi.bank.in/web/careers",
    lastVerified: verifiedOn,
    title: "SBI PO Photo, Signature, Thumb & Declaration Size | MyDocPro",
    metaDescription:
      "Resize your SBI PO photo (20–50 KB), signature (10–20 KB), left thumb impression and handwritten declaration as JPG files in your browser. Free and private.",
    h1: "SBI PO Photo, Signature, Thumb & Declaration Resizer",
    intro:
      "These four JPEG presets follow Annexure II of SBI's Probationary Officer advertisement CRPD/PO/2026-27/09. Check the advertisement for your own recruitment cycle before reusing them.",
    documents: [
      jpg(
        "photo",
        "Photograph",
        20,
        50,
        [
          "Use a recent passport-style colour photo against a light, preferably white, background.",
          "Caps, hats and dark glasses are not acceptable. Religious headwear is allowed if it leaves the face clear.",
        ],
        {
          widthPx: 200,
          heightPx: 230,
          dimensionsNote: "Preferred export dimensions in the advertisement.",
        },
      ),
      jpg(
        "signature",
        "Signature",
        10,
        20,
        [
          "Sign on white paper with a black ink pen. Signatures in capital letters are not accepted.",
        ],
        {
          widthPx: 140,
          heightPx: 60,
          dimensionsNote: "Preferred export dimensions in the advertisement.",
        },
      ),
      jpg(
        "thumb",
        "Left-hand thumb impression",
        20,
        50,
        [
          "Press your left thumb on white paper using black or blue ink. If the left thumb is missing, the right thumb may be used.",
        ],
        {
          widthPx: 240,
          heightPx: 240,
          dpi: 200,
          dimensionsNote:
            "Preferred 240 × 240 pixels at 200 DPI, about 3 × 3 cm.",
        },
      ),
      jpg(
        "declaration",
        "Handwritten declaration",
        50,
        100,
        [
          "Write the declaration in English in your own handwriting, in black ink on white paper. Capital letters are not accepted.",
          "Copy the exact declaration text from the advertisement and fill in your name and date of birth.",
        ],
        {
          widthPx: 800,
          heightPx: 400,
          dpi: 200,
          dimensionsNote:
            "Preferred 800 × 400 pixels at 200 DPI, about 10 × 5 cm.",
        },
      ),
    ],
    livePhoto: {
      required: true,
      note: "The advertisement also requires a live photograph captured with a webcam or mobile phone, in addition to the uploaded photo.",
      tips: [
        "Use even light and a plain background, and look straight at the camera.",
        "Remove caps and dark glasses before you capture the live photo.",
      ],
    },
    steps: [
      "Check that the advertisement is the one for your recruitment cycle.",
      "Choose the matching document and open a clear scan or portrait.",
      "Frame the face, thumb, signature or full declaration inside the crop and check the preview.",
      "Download each JPG separately and match it to its SBI upload field.",
    ],
    rejectionReasons: [
      "The signature or declaration is written in capital letters.",
      "The thumb impression is smudged or the declaration text differs from the advertisement.",
      "A file is placed in the wrong field or its edges are cropped.",
    ],
    notes: [
      "Scan at 200 dpi or higher. The pixel sizes are marked preferred, so follow any limit shown beside the upload field.",
    ],
    faqs: [
      faq(
        "What is the SBI PO photo size?",
        "A JPG or JPEG between 20 and 50 KB. The preferred size is 200 × 230 pixels.",
      ),
      faq(
        "What is the SBI PO signature size?",
        "A JPG or JPEG between 10 and 20 KB. The preferred size is 140 × 60 pixels.",
      ),
      faq(
        "What size are the thumb impression and declaration?",
        "The thumb impression is 20–50 KB at 240 × 240 pixels and the declaration is 50–100 KB at 800 × 400 pixels, both JPG at 200 DPI.",
      ),
      faq(
        "Do I need a live photo?",
        "Yes. The advertisement asks candidates to capture and upload a live photograph by webcam or mobile phone.",
      ),
      privateFiles,
    ],
    sources: [
      source(
        "SBI PO advertisement CRPD/PO/2026-27/09, Annexure II",
        "https://sbi.bank.in/csfile/18062026_1_Detailed_Adv.2026.pdf",
      ),
      source("SBI careers", "https://sbi.bank.in/web/careers"),
    ],
  },
];

// Printed-photo guidance read from official passport and PAN instructions.
// Neither gives a verified online KB or pixel limit, so these stay checklists
// without a resize preset and are kept out of search results.
export const checklistOverrides = {
  passport: {
    lastVerified: verifiedOn,
    intro:
      "Passport Seva instructions describe a printed photograph. For applications at a Passport Seva Kendra, the photo is captured on site and no photograph is needed. No online file-size limit was found in the official instructions.",
    steps: [
      "Open the current instruction booklet for your application route.",
      "Prepare a recent colour photo, 4.5 cm long and 3.5 cm wide, on a plain white background.",
      "Show a frontal view with the head centred, eyes open and both ears visible. Do not sign the photograph.",
      "Print on good-quality photo paper at actual size. Black-and-white and computer-print photographs are not accepted.",
    ],
    faqs: [
      {
        question: "What size is a passport photo for the Indian passport form?",
        answer:
          "The instruction booklet asks for a recent colour photograph, 4.5 cm long by 3.5 cm wide, on a plain white background, with the dress in a dark colour.",
      },
      {
        question: "Is a photograph needed at a Passport Seva Kendra?",
        answer:
          "The booklet says a photograph is not required for applications submitted at a Passport Seva Kendra or Post Office Passport Seva Kendra. It applies to other collection centres.",
      },
      {
        question: "Is there an official KB limit for uploading a passport photo?",
        answer:
          "None was found in the official passport instructions, so MyDocPro offers no KB preset. Use the limit shown in your own form.",
      },
    ],
    sources: [
      {
        label: "Passport application form instruction booklet",
        url: "https://www.passportindia.gov.in/AppOnlineProject/pdf/ApplicationformInstructionBooklet-V3.0.pdf",
      },
      {
        label: "Passport Seva official website",
        url: "https://www.passportindia.gov.in/",
      },
    ],
  },
  "pan-card": {
    lastVerified: verifiedOn,
    intro:
      "The printed Form 49A instructions ask for two recent colour photographs, 4.5 cm by 3.5 cm, with a white background. Online scanned-image limits are published by the PAN service provider and differ between its own pages, so check the portal before uploading.",
    steps: [
      "Read the Form 49A instructions for your applicant type.",
      "Prepare two recent colour photographs of 4.5 × 3.5 cm on a white background for the printed form.",
      "Sign inside the box provided and across the left photograph as the instructions describe.",
      "For scanned-image uploads, use the limits shown on the portal at the time you apply.",
    ],
    faqs: [
      {
        question: "What photo size does Form 49A ask for?",
        answer:
          "Two recent colour photographs with a white background, 4.5 cm by 3.5 cm, affixed without staples or clips.",
      },
      {
        question: "What are the online PAN scan limits?",
        answer:
          "Protean's guidance lists JPEG, 200 DPI and a maximum of 50 KB for photo and signature, but its pages disagree on the photo dimensions. Confirm the figures on the portal itself.",
      },
      {
        question: "Where do I sign on Form 49A?",
        answer:
          "Across the left photograph so that part of the signature is on the photo and part on the form, and again inside the box at the bottom right.",
      },
    ],
    sources: [
      {
        label: "UTIITSL instructions for filling Form 49A",
        url: "https://www.pan.utiitsl.com/downloadFile?FileName=PAN+CR+Instruction+-+Individuals.pdf",
      },
      {
        label: "Protean PAN scanned document guidance",
        url: "https://www.proteantech.in/articles/pan-card-documents-scanning-uploading-method",
      },
    ],
  },
};
