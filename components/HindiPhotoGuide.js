import Link from "next/link";
import { Card, ToolLayout } from "./ui.js";
import ResizeFaqs from "./ResizeFaqs.js";
import PhotoSizeLinks from "./PhotoSizeLinks.js";
import { useLocale } from "./Locale.js";
import { sizePixels } from "../src/photo-sizes.js";
import { hindiSizeFaqs, hindiSizeFraming } from "../src/hi-content.js";

export default function HindiPhotoGuide({ size }) {
  const { href } = useLocale();
  const source = size.width > size.height ? [1600, 1200] : [1200, 1600];
  const scale = Math.max(size.width / source[0], size.height / source[1]);
  const crop = [size.width, size.height].map((value) =>
    Math.round(value / scale),
  );
  return (
    <ToolLayout as="section">
      <Card className="tool-guide">
        <h2>{size.label} फोटो में सही हिस्सा कैसे रखें</h2>
        <p>{hindiSizeFraming[size.slug]}</p>
        <h3>बीच से क्रॉप करने का उदाहरण</h3>
        <p>
          {source.join(" × ")} पिक्सेल की मूल फोटो में Fill विकल्प लगभग{" "}
          {crop.join(" × ")} पिक्सेल का हिस्सा रखता है। उस हिस्से को 300 DPI पर{" "}
          {sizePixels(size).join(" × ")} पिक्सेल में बदला जाता है। यह गणना क्रॉप
          का आकार बताती है; प्रीव्यू में जाँचें कि ज़रूरी विवरण बाहर तो नहीं कट
          रहे। पूरी फोटो रखने के लिए Fit inside चुनें, जो बची जगह में सफ़ेद
          किनारे जोड़ता है।
        </p>
        <p>
          प्रिंट के लिए Actual size या 100% चुनें और एक नमूना मापें: चौड़ाई{" "}
          {size.width} cm और ऊँचाई {size.height} cm होनी चाहिए। पूरी A4 शीट में
          फिट करने का विकल्प एक फोटो को बड़ा कर देगा। कई कॉपियाँ चाहिए तो{" "}
          <Link href="/passport-sheet">फोटो शीट टूल (अंग्रेज़ी)</Link> खोलें।
        </p>
        <h2>{size.label} फोटो बनाने के चरण</h2>
        <ol>
          <li>
            अपनी मूल फोटो चुनें। शुरुआती सेटिंग {size.label}, सेंटीमीटर और 300
            DPI होती है।
          </li>
          <li>
            बीच से काटें (Fill) का प्रीव्यू जाँचें। पूरी फोटो को सफ़ेद किनारों
            के साथ रखने के लिए पूरा फोटो रखें (Fit inside) चुनें।
          </li>
          <li>
            आवेदन में स्वीकार होने वाला फ़ॉर्मैट चुनें। फ़ाइल आकार की सीमा हो तो
            वैकल्पिक अधिकतम KB भरें।
          </li>
          <li>
            फोटो डाउनलोड करें और जमा करने से पहले क्रॉप, पिक्सेल माप तथा फ़ाइल
            आकार जाँचें।
          </li>
        </ol>
        <ResizeFaqs faqs={hindiSizeFaqs(size)} />
        <p>
          <Link href={href("/resize-image")}>अपनी ज़रूरत का माप चुनें</Link>
          {" · "}
          <Link href={href("/cm-to-pixels")}>CM से पिक्सेल निकालें</Link>
        </p>
        <PhotoSizeLinks exclude={size.slug} />
      </Card>
    </ToolLayout>
  );
}
