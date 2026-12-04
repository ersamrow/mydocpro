import { photoSizeHref } from "../src/photo-sizes.js";
import Link from "next/link";
import { Button, Card, ToolLayout } from "./ui.js";
import { Icon } from "./Shared.js";
import TrustBadges from "./TrustBadges.js";
import ResizeFaqs from "./ResizeFaqs.js";
import { useLocale } from "./Locale.js";
import { photoSizes, sizePixels } from "../src/photo-sizes.js";
import { hindiHomeFaqs, hindiPageCopy } from "../src/hi-content.js";

export default function HindiHome() {
  const { href } = useLocale();
  return (
    <ToolLayout className="hindi-home" id="tools">
      <div className="tool-heading">
        <span className="page-kicker">फोटो टूल · हिंदी में</span>
        <h1>{hindiPageCopy[""].name}</h1>
        <p className="intro">
          फ़ॉर्म या प्रिंट के लिए फोटो तैयार करें। चौड़ाई, ऊँचाई, DPI और ज़रूरी
          KB सीमा चुनें, फिर तैयार फोटो डाउनलोड करें। प्रोसेसिंग आपके ब्राउज़र
          में होती है।
        </p>
        <TrustBadges toolId="" />
      </div>
      <section aria-labelledby="hindi-tools-heading">
        <h2 id="hindi-tools-heading">अपना टूल चुनें</h2>
        <div className="grid">
          <Card as={Link} className="card image" href={href("/resize-image")}>
            <span className="tool-icon">
              <Icon name="expand" />
            </span>
            <h3>फोटो का आकार बदलें</h3>
            <p>
              cm, mm, इंच या पिक्सेल में चौड़ाई और ऊँचाई तय करें। क्रॉप,
              फ़ॉर्मैट और वैकल्पिक KB सीमा साथ में चुनें।
            </p>
            <span className="go">
              <Icon name="arrow-up-right" />
            </span>
          </Card>
          <Card as={Link} className="card image" href={href("/cm-to-pixels")}>
            <span className="tool-icon">
              <Icon name="grid2x2" />
            </span>
            <h3>CM से पिक्सेल निकालें</h3>
            <p>
              चुने हुए DPI पर सेंटीमीटर, मिलीमीटर और इंच को पिक्सेल में बदलें।
              पिक्सेल से छपाई का माप भी निकाल सकते हैं।
            </p>
            <span className="go">
              <Icon name="arrow-up-right" />
            </span>
          </Card>
        </div>
      </section>
      <Card className="tool-guide" id="photo-sizes">
        <h2>फोटो के आम आकार</h2>
        <p>
          किसी आकार को चुनने पर उसी माप वाला रीसाइज़र खुलेगा। नीचे पिक्सेल 300
          DPI के अनुसार हैं; अपने आवेदन की वर्तमान शर्तें ज़रूर जाँचें।
        </p>
        <div className="quick-links">
          {photoSizes.map((size) => (
            <Link
              className="chip"
              key={size.slug}
              href={href(photoSizeHref(size))}
              prefetch={false}
            >
              {size.label} · {sizePixels(size).join(" × ")} पिक्सेल
            </Link>
          ))}
        </div>
      </Card>
      <Card className="tool-guide">
        <h2>तीन आसान चरण</h2>
        <ol>
          <li>मूल फोटो चुनें और फ़ॉर्म में माँगा गया माप पढ़ें।</li>
          <li>
            चौड़ाई, ऊँचाई और DPI भरें। ज़रूरत हो तो अधिकतम KB सीमा भी दें।
          </li>
          <li>
            प्रीव्यू देखें, डाउनलोड करें और जमा करने से पहले फ़ाइल जाँचें।
          </li>
        </ol>
        <p>
          धुंधली फोटो को बड़ा करने से खोया हुआ विवरण वापस नहीं आता। साफ़ मूल
          फोटो से शुरू करें और चेहरे, बालों तथा कंधों के कटने की जाँच करें।
        </p>
      </Card>
      <Card className="tool-guide">
        <h2>PDF और दूसरे टूल भी उपलब्ध हैं</h2>
        <p>
          PDF जोड़ने, फ़ाइलों को कंप्रेस करने और दूसरे कामों के लिए हमारा पूरा
          टूल संग्रह खोलें। ये अतिरिक्त पेज अभी अंग्रेज़ी में हैं।
        </p>
        <Button as={Link} href="/#tools" lang="en">
          All tools (English)
        </Button>
      </Card>
      <Card className="tool-guide">
        <ResizeFaqs faqs={hindiHomeFaqs} />
      </Card>
    </ToolLayout>
  );
}
