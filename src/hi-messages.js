import shell from "./hi-shell.js";
import editor from "./hi-editor.js";

const messages = {
  ...shell,
  "Add MyDocPro to your favorite sources on Google": "Google पर MyDocPro को अपने पसंदीदा स्रोतों में जोड़ें",
  "Preferences": "पसंद",
  "File size": "फ़ाइल का आकार",
  "Dimensions": "चौड़ाई और ऊँचाई",
  "Resolution": "रिज़ॉल्यूशन",
  "Format": "फ़ॉर्मैट",
  "Matches": "सही है",
  "Check": "जाँचें",
  "Expand preview": "प्रीव्यू बड़ा करें",
  "Process another": "दूसरी फ़ाइल चुनें",
  "Search exams by name": "परीक्षा का नाम खोजें",
  "No matching exams. Try a shorter name.": "कोई परीक्षा नहीं मिली। छोटा नाम लिखें।",
  "Zoom in": "बड़ा करें",
  "Zoom out": "छोटा करें",
  "Reset zoom": "ज़ूम रीसेट करें",
  ...editor,
  "PDF TOOLS": "PDF टूल",
  "PHOTO PRESETS": "फोटो के तय आकार",
  "IMAGE TOOLS": "फोटो टूल",
  "Tool workflow": "टूल इस्तेमाल करने के चरण",
  "Choose files": "फ़ाइलें चुनें",
  "Adjust settings": "सेटिंग बदलें",
  Download: "डाउनलोड करें",
  "Choose images or drop them here": "फोटो चुनें या यहाँ खींचकर छोड़ें",
  "Choose an image or drop it here": "फोटो चुनें या यहाँ खींचकर छोड़ें",
  "Choose images": "फोटो चुनें",
  "Choose image": "फोटो चुनें",
  "JPG, PNG, WebP, AVIF, BMP, ICO, GIF or HEIC/HEIF · up to 25 MB · animated inputs export as still images":
    "JPG, PNG, WebP, AVIF, BMP, ICO, GIF या HEIC/HEIF · अधिकतम 25 MB · एनिमेटेड फ़ाइल से स्थिर फोटो बनेगी",
  "Your file": "आपकी फ़ाइल",
  "Check it before saving.": "सहेजने से पहले जाँच लें।",
  "Choose settings": "सेटिंग चुनें",
  "Choose the size and format you need.": "ज़रूरी आकार और फ़ॉर्मैट चुनें।",
  "{count} file selected": "{count} फ़ाइल चुनी गई",
  "{count} files selected": "{count} फ़ाइलें चुनी गईं",
  "Add more files": "और फ़ाइलें जोड़ें",
  "Replace all": "सभी फ़ाइलें बदलें",
  "Upload another file": "दूसरी फ़ाइल चुनें",
  "Move {name} up": "{name} को ऊपर ले जाएं",
  "Move {name} down": "{name} को नीचे ले जाएं",
  "Remove {name}": "{name} हटाएं",
  "Selected image: {name}": "चुनी हुई फोटो: {name}",
  "Preview of {name}": "{name} का प्रीव्यू",
  "Filename & preferences": "फ़ाइल का नाम और पसंद",
  "Size & output options": "आकार और डाउनलोड के विकल्प",
  Width: "चौड़ाई",
  Height: "ऊँचाई",
  Unit: "इकाई",
  Centimetres: "सेंटीमीटर",
  Millimetres: "मिलीमीटर",
  Pixels: "पिक्सेल",
  Inches: "इंच",
  Fit: "फोटो कैसे फिट करें",
  "Fit inside (white padding)": "पूरा फोटो रखें (Fit inside) — सफ़ेद किनारे",
  "Fill (centre crop)": "बीच से काटें (Fill)",
  Stretch: "खींचकर भरें (Stretch)",
  "Output format": "डाउनलोड का फ़ॉर्मैट",
  "Max size (KB, optional)": "अधिकतम आकार (KB, वैकल्पिक)",
  "Output filename": "डाउनलोड की फ़ाइल का नाम",
  "Output filename (optional)": "डाउनलोड की फ़ाइल का नाम (वैकल्पिक)",
  "File name (optional)": "फ़ाइल का नाम (वैकल्पिक)",
  "Results exceed 150 MB. Download the completed files, then process a smaller batch.":
    "तैयार फ़ाइलें 150 MB से बड़ी हैं। बनी हुई फ़ाइलें डाउनलोड करें, फिर कम फ़ाइलें एक साथ चुनें।",
  "Stretch changes the original aspect ratio by more than 5%; the image may look distorted.":
    "Stretch से मूल चौड़ाई-ऊँचाई का अनुपात 5% से अधिक बदल रहा है; फोटो का आकार बिगड़ सकता है।",
  "Default filename": "अपने आप चुना गया फ़ाइल नाम",
  "Optional — use the default name": "वैकल्पिक — अपने आप नाम चुनने दें",
  "Not set": "तय नहीं किया",
  "{label} — exact value": "{label} — सटीक मान",
  "{label} presets": "{label} के तय विकल्प",
  "Higher DPI gives more detail and usually a larger file.":
    "अधिक DPI से पिक्सेल बढ़ते हैं और आम तौर पर फ़ाइल बड़ी होती है।",
  "Optional. Leave blank to use an automatic filename.":
    "वैकल्पिक। अपने आप फ़ाइल नाम चुनने के लिए खाली छोड़ें।",
  "Undo settings": "पिछली सेटिंग वापस लाएं",
  "Reset settings": "सेटिंग रीसेट करें",
  "Remember settings on this device": "इस डिवाइस पर सेटिंग याद रखें",
  "Saved preferences could not be loaded.": "सहेजी गई सेटिंग नहीं खुल सकीं।",
  "Browser storage is unavailable; changes apply only to this session.":
    "ब्राउज़र में सेटिंग सहेज नहीं सकते; बदलाव केवल इस सत्र में रहेंगे।",
  "Defaults restored; saved preferences for this tool cleared.":
    "शुरुआती सेटिंग वापस आ गई हैं; इस टूल की सहेजी हुई पसंद हटा दी गई है।",
  "{count} file ready to download": "{count} फ़ाइल डाउनलोड के लिए तैयार",
  "{count} files ready to download": "{count} फ़ाइलें डाउनलोड के लिए तैयार",
  " · Some files could not be completed": " · कुछ फ़ाइलों का काम पूरा नहीं हुआ",
  "{count} image ready · Review settings, then save.":
    "{count} फोटो तैयार · सेटिंग जाँचें, फिर सहेजें।",
  "{count} images ready · Review settings, then save.":
    "{count} फोटो तैयार · सेटिंग जाँचें, फिर सहेजें।",
  "Resize images – free": "फोटो का आकार बदलें — मुफ़्त",
  "Save result": "तैयार फ़ाइल सहेजें",
  "Checking files…": "फ़ाइलें जाँची जा रही हैं…",
  "Processing on your device…": "आपके डिवाइस पर काम हो रहा है…",
  "Processing…": "काम चल रहा है…",
  "Processing file": "फ़ाइल पर काम चल रहा है",
  "Processing image {current} of {total}…":
    "{total} में से {current} फोटो पर काम हो रहा है…",
  "Done! Download from the action bar and check the result before submitting.":
    "तैयार है! डाउनलोड बटन से फ़ाइल सहेजें और जमा करने से पहले जाँच लें।",
  "Processing cancelled. Completed downloads remain available.":
    "काम रोक दिया गया। तैयार फ़ाइलें अभी भी डाउनलोड कर सकते हैं।",
  "Processing cancelled.": "काम रोक दिया गया।",
  "Could not process this file. Try another file.":
    "इस फ़ाइल पर काम नहीं हो सका। दूसरी फ़ाइल चुनें।",
  "Cancel processing": "काम रोकें",
  "Cancelling…": "काम रोका जा रहा है…",
  "Cancelling… finishing the current operation.":
    "काम रोका जा रहा है… मौजूदा चरण पूरा होने दें।",
  "Available downloads": "उपलब्ध डाउनलोड",
  "Your files are ready": "आपकी फ़ाइलें तैयार हैं",
  "Original:": "मूल:",
  "Output:": "तैयार फ़ाइल:",
  "Compare the result before submitting. Your original files are unchanged.":
    "जमा करने से पहले तैयार फ़ाइल जाँच लें। आपकी मूल फ़ाइलों में कोई बदलाव नहीं हुआ है।",
  "Download {name}": "{name} डाउनलोड करें",
  "Download {format} ↓": "{format} डाउनलोड करें ↓",
  "Preparing download…": "डाउनलोड तैयार हो रहा है…",
  "Download all (ZIP)": "सभी फ़ाइलें डाउनलोड करें (ZIP)",
  "Preparing ZIP…": "ZIP तैयार हो रही है…",
  "ZIP ready.": "ZIP तैयार है।",
  "ZIP is too large. Download the files individually.":
    "ZIP बहुत बड़ी है। फ़ाइलें अलग-अलग डाउनलोड करें।",
  "Please wait for file processing to finish.":
    "फ़ाइल का काम पूरा होने तक प्रतीक्षा करें।",
  "Please choose JPG, PNG, WebP, AVIF, BMP, ICO, GIF, HEIC or HEIF images.":
    "कृपया JPG, PNG, WebP, AVIF, BMP, ICO, GIF, HEIC या HEIF फोटो चुनें।",
  "Please process at most 50 files at a time.":
    "एक बार में अधिकतम 50 फ़ाइलें चुनें।",
  "Please keep the total input under 100 MB.":
    "चुनी गई सभी फ़ाइलों का कुल आकार 100 MB से कम रखें।",
  "Please use images under 50 megapixels.":
    "50 मेगापिक्सेल से छोटी फोटो चुनें।",
  "Please use an image under 50 megapixels.":
    "50 मेगापिक्सेल से छोटी फोटो चुनें।",
  "The image is damaged or cannot be decoded. Export a fresh copy.":
    "फोटो खराब है या खुल नहीं सकती। नई कॉपी बनाकर चुनें।",
  "Enter a positive size limit.": "आकार की सीमा शून्य से अधिक भरें।",
  "Cannot reach this file size at the requested dimensions. Increase the size limit or lower the DPI.":
    "चुने गए माप पर इतनी छोटी फ़ाइल नहीं बन सकती। KB सीमा बढ़ाएं या DPI कम करें।",
  "Cannot reach the requested size. Try a larger limit.":
    "चुना गया फ़ाइल आकार नहीं मिल सका। बड़ी सीमा चुनें।",
  "This browser could not encode the image.":
    "यह ब्राउज़र फोटो तैयार नहीं कर सका।",
  "This HEIC/HEIF image could not be decoded.":
    "यह HEIC/HEIF फोटो खुल नहीं सकी।",
  "Could not decode this HEIC/HEIF image.": "यह HEIC/HEIF फोटो खुल नहीं सकी।",
  "Upscaling above 1.5× can make this image look soft. Use a larger original for sharper output.":
    "फोटो को 1.5 गुना से अधिक बड़ा करने पर धुंधलापन आ सकता है। साफ़ नतीजे के लिए बड़ी मूल फोटो चुनें।",
};

function interpolate(text, values = {}) {
  return text.replace(/\{(\w+)\}/g, (match, key) =>
    Object.hasOwn(values, key) ? String(values[key]) : match,
  );
}
// Keep processing and validation contracts in English; localize their known
// messages at the UI boundary without changing filenames or diagnostic detail.
export function translate(text, values, locale = "en") {
  if (typeof text !== "string") return text;
  if (locale !== "hi") return interpolate(text, values);
  if (Object.hasOwn(messages, text)) return interpolate(messages[text], values);
  let match = text.match(
    /^Enter a valid (width|height|dpi|maxKB) between ([\d.e+-]+) and ([\d.e+-]+)\.$/,
  );
  if (match)
    return `${{ width: "चौड़ाई", height: "ऊँचाई", dpi: "DPI", maxKB: "अधिकतम KB" }[match[1]]} ${match[2]} और ${match[3]} के बीच भरें।`;
  const fileErrors = [
    [
      " is empty. Choose a file with content.",
      " खाली है। सामग्री वाली फ़ाइल चुनें।",
    ],
    [" exceeds the file-size limit.", " फ़ाइल आकार की सीमा से बड़ी है।"],
    [
      " is not a supported image. Choose JPG, PNG, WebP, AVIF, BMP, ICO, GIF, HEIC or HEIF.",
      " समर्थित फोटो नहीं है। JPG, PNG, WebP, AVIF, BMP, ICO, GIF, HEIC या HEIF चुनें।",
    ],
  ];
  for (const [suffix, translated] of fileErrors) {
    if (text.endsWith(suffix))
      return text.slice(0, -suffix.length) + translated;
  }
  for (const error of [
    "Please use images under 50 megapixels.",
    "The image is damaged or cannot be decoded. Export a fresh copy.",
  ]) {
    if (text.endsWith(": " + error))
      return text.slice(0, -error.length) + messages[error];
  }
  return interpolate(text, values);
}
