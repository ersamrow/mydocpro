import { photoSizeHref } from "../src/photo-sizes.js";
import { useState } from "react";
import Link from "next/link";
import { Button, Card, ToolLayout } from "./ui.js";
import { Icon } from "./Shared.js";
import TrustBadges from "./TrustBadges.js";
import { photoSizes, sizePixels } from "../src/photo-sizes.js";
import styles from "./CmToPixels.module.css";
import ResizeFaqs from "./ResizeFaqs.js";
import { calculatorFaqs } from "../src/tool-faqs.js";
import { useLocale } from "./Locale.js";
import { hindiCalculatorFaqs, hindiPageCopy } from "../src/hi-content.js";

const units = {
  cm: { label: "Centimetres (cm)", perInch: 2.54 },
  mm: { label: "Millimetres (mm)", perInch: 25.4 },
  inch: { label: "Inches", perInch: 1 },
};
const concise = (value) =>
  Number(value.toFixed(4)).toLocaleString("en-IN", {
    maximumFractionDigits: 4,
  });
const isPositive = (value) => Number.isFinite(value) && value > 0;

export default function CmToPixels() {
  const { locale, href } = useLocale();
  const hi = locale === "hi";
  const copy = (english, hindi) => (hi ? hindi : english);
  const unitLabels = hi
    ? { cm: "सेंटीमीटर (cm)", mm: "मिलीमीटर (mm)", inch: "इंच" }
    : Object.fromEntries(
        Object.entries(units).map(([key, item]) => [key, item.label]),
      );
  const [direction, setDirection] = useState("to-pixels");
  const [unit, setUnit] = useState("cm");
  const [width, setWidth] = useState("3.5");
  const [height, setHeight] = useState("");
  const [dpi, setDpi] = useState("300");
  const toPixels = direction === "to-pixels";
  const physicalUnit = unit === "inch" ? copy("inches", "इंच") : unit;
  const inputUnit = toPixels ? physicalUnit : copy("pixels", "पिक्सेल");
  const density = Number(dpi);
  const validWidth = isPositive(Number(width));
  const validHeight = height === "" || isPositive(Number(height));
  const validDpi = isPositive(density);
  const dimensions = height === "" ? [width] : [width, height];
  const results = dimensions.map((value) =>
    toPixels
      ? Math.round((Number(value) / units[unit].perInch) * density)
      : (Number(value) / density) * units[unit].perInch,
  );
  const valid =
    validWidth && validHeight && validDpi && results.every(Number.isFinite);

  return (
    <ToolLayout className={styles.page}>
      <div className={`tool-heading ${styles.intro}`}>
        <Button as={Link} className="back" href={href("/")}>
          <Icon name="grid2x2" />
          {copy("All tools", "सभी टूल")}
        </Button>
        <h1>
          {hi ? hindiPageCopy["cm-to-pixels"].name : "CM to Pixels Converter"}
        </h1>
        <p className="intro">
          {copy(
            "Convert cm, mm or inches to pixels, or calculate physical size from pixels at your chosen DPI. All calculations run in your browser.",
            "चुने हुए DPI पर cm, mm या इंच को पिक्सेल में बदलें, या पिक्सेल से छपाई का माप निकालें। सभी गणनाएँ आपके ब्राउज़र में होती हैं।",
          )}
        </p>
        <TrustBadges />
      </div>
      <Card aria-labelledby="conversion-heading">
        <h2 id="conversion-heading">
          {copy("Convert dimensions", "माप बदलें")}
        </h2>
        <p id="conversion-help">
          {copy(
            "For one measurement, enter a width and leave the height blank. For a photo, enter both dimensions and choose the DPI you need.",
            "एक माप के लिए केवल चौड़ाई भरें और ऊँचाई खाली छोड़ दें। फोटो के लिए चौड़ाई और ऊँचाई दोनों भरें और ज़रूरी DPI चुनें।",
          )}
        </p>
        <div className={styles.fields}>
          <label htmlFor="conversion-direction">
            {copy("Conversion", "किसमें बदलना है")}
            <select
              id="conversion-direction"
              value={direction}
              onChange={(event) => setDirection(event.target.value)}
            >
              <option value="to-pixels">
                {copy("Physical size → pixels", "लंबाई का माप → पिक्सेल")}
              </option>
              <option value="from-pixels">
                {copy("Pixels → physical size", "पिक्सेल → लंबाई का माप")}
              </option>
            </select>
          </label>
          <label htmlFor="conversion-unit">
            {copy("Physical unit", "माप की इकाई")}
            <select
              id="conversion-unit"
              value={unit}
              onChange={(event) => setUnit(event.target.value)}
            >
              {Object.keys(units).map((key) => (
                <option key={key} value={key}>
                  {unitLabels[key]}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className={`${styles.fields} ${styles.dimensions}`}>
          <label htmlFor="conversion-amount">
            {copy("Width", "चौड़ाई")} ({inputUnit})
            <input
              id="conversion-amount"
              type="number"
              min="0"
              step="any"
              inputMode="decimal"
              required
              value={width}
              onChange={(event) => setWidth(event.target.value)}
              aria-describedby="conversion-help conversion-result"
              aria-invalid={!validWidth}
            />
          </label>
          <label htmlFor="conversion-height">
            {copy("Height", "ऊँचाई")} ({inputUnit},{" "}
            {copy("optional", "वैकल्पिक")})
            <input
              id="conversion-height"
              type="number"
              min="0"
              step="any"
              inputMode="decimal"
              value={height}
              onChange={(event) => setHeight(event.target.value)}
              aria-describedby="conversion-help conversion-result"
              aria-invalid={!validHeight}
            />
          </label>
          <label htmlFor="conversion-dpi">
            {copy("DPI (pixels per inch)", "DPI (पिक्सेल प्रति इंच)")}
            <input
              id="conversion-dpi"
              type="number"
              min="0"
              step="any"
              inputMode="decimal"
              required
              value={dpi}
              onChange={(event) => setDpi(event.target.value)}
              aria-describedby="conversion-result"
              aria-invalid={!validDpi}
            />
          </label>
        </div>
        <div
          id="conversion-result"
          className={styles.result}
          role="status"
          aria-live="polite"
          aria-atomic="true"
        >
          {valid ? (
            <>
              <strong>
                {results.map(concise).join(" × ")}{" "}
                {toPixels ? copy("px", "पिक्सेल") : physicalUnit}
              </strong>
              <span>
                {" "}
                {hi
                  ? `${concise(density)} DPI पर`
                  : `at ${concise(density)} DPI`}
                {toPixels
                  ? copy(
                      " · rounded to the nearest pixel",
                      " · निकटतम पूरे पिक्सेल तक",
                    )
                  : copy(
                      " · rounded to 4 decimal places",
                      " · दशमलव के 4 अंकों तक",
                    )}
              </span>
            </>
          ) : (
            <span>
              {copy(
                "Enter a width and DPI greater than zero. Leave height blank or enter a positive value.",
                "चौड़ाई और DPI शून्य से अधिक रखें। ऊँचाई खाली छोड़ें या शून्य से बड़ा माप भरें।",
              )}
            </span>
          )}
        </div>
        <p>
          {copy(
            "Changing the DPI changes the calculated dimensions. Your original photo stays the same.",
            "DPI बदलने से गणना का परिणाम बदलता है। मूल फोटो में कोई बदलाव नहीं होता।",
          )}
        </p>
        <p>
          {hi ? (
            <>
              तैयार फ़ाइल बनाने के लिए{" "}
              <Link href={href("/resize-image")}>
                फोटो को cm, mm या पिक्सेल में रीसाइज़ करें
              </Link>{" "}
              या <Link href="/exam-photo">आवेदन फोटो प्रीसेट (अंग्रेज़ी)</Link>{" "}
              खोलें।
            </>
          ) : (
            <>
              <Link href="/resize-image">
                Resize an image in cm, mm or pixels
              </Link>{" "}
              to create the actual file, or use{" "}
              <Link href="/exam-photo">
                photo presets for application forms
              </Link>
              .
            </>
          )}
        </p>
      </Card>
      <Card
        className={styles.reference}
        aria-labelledby="conversion-table-heading"
      >
        <h2 id="conversion-table-heading">
          {copy(
            "Photo sizes in pixels at 200 and 300 DPI",
            "200 और 300 DPI पर फोटो के आम आकार पिक्सेल में",
          )}
        </h2>
        <p>
          {copy(
            "Select a size to open the photo resizer at 300 DPI. If your form asks for 200 DPI, change the DPI in the resizer before saving.",
            "आकार चुनने पर रीसाइज़र 300 DPI पर खुलेगा। अगर फ़ॉर्म में 200 DPI चाहिए, तो सेव करने से पहले रीसाइज़र में DPI बदलें।",
          )}
        </p>
        <div
          className={styles.scroll}
          tabIndex={0}
          role="region"
          aria-label={copy(
            "Photo size conversion table",
            "फोटो के माप और पिक्सेल की तालिका",
          )}
        >
          <table>
            <caption>
              {copy(
                "Width × height, rounded to whole pixels",
                "चौड़ाई × ऊँचाई; निकटतम पूरे पिक्सेल में",
              )}
            </caption>
            <thead>
              <tr>
                <th scope="col">{copy("Size in cm", "cm में माप")}</th>
                <th scope="col">{copy("Size in mm", "mm में माप")}</th>
                <th scope="col">200 DPI</th>
                <th scope="col">300 DPI</th>
              </tr>
            </thead>
            <tbody>
              {photoSizes.map((size) => (
                <tr key={size.slug}>
                  <th scope="row">
                    <Link href={href(photoSizeHref(size))}>
                      {size.width} × {size.height} cm
                    </Link>
                  </th>
                  <td>
                    {Number((size.width * 10).toFixed(4))} ×{" "}
                    {Number((size.height * 10).toFixed(4))} mm
                  </td>
                  <td>
                    {sizePixels(size, 200).join(" × ")} {copy("px", "पिक्सेल")}
                  </td>
                  <td>
                    {sizePixels(size, 300).join(" × ")} {copy("px", "पिक्सेल")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <h3>
          {copy(
            "10 × 15 cm and 13 × 18 cm in pixels",
            "10 × 15 cm और 13 × 18 cm का माप पिक्सेल में",
          )}
        </h3>
        <p>
          {copy(
            "A 10 × 15 cm photo is 1,181 × 1,772 pixels at 300 DPI or 591 × 886 at 150 DPI. A 13 × 18 cm print needs 1,535 × 2,126 pixels at 300 DPI or 768 × 1,063 at 150 DPI. For a landscape print, swap the width and height.",
            "10 × 15 cm की फोटो 300 DPI पर 1,181 × 1,772 और 150 DPI पर 591 × 886 पिक्सेल की होती है। 13 × 18 cm के प्रिंट के लिए 300 DPI पर 1,535 × 2,126 और 150 DPI पर 768 × 1,063 पिक्सेल चाहिए। आड़े प्रिंट के लिए चौड़ाई और ऊँचाई आपस में बदलें।",
          )}
        </p>
        <h3>{copy("How the conversion works", "गणना कैसे होती है")}</h3>
        <p>
          {copy(
            "Pixels = cm ÷ 2.54 × DPI. For millimetres, divide by 25.4 instead; for inches, multiply by DPI. To reverse the calculation, divide pixels by DPI to obtain inches, then multiply by 2.54 for cm or 25.4 for mm.",
            "पिक्सेल = cm ÷ 2.54 × DPI। मिलीमीटर के लिए 25.4 से भाग दें और इंच के लिए DPI से गुणा करें। उलटी गणना में पिक्सेल को DPI से भाग देने पर इंच मिलते हैं; cm के लिए इसे 2.54 से और mm के लिए 25.4 से गुणा करें।",
          )}
        </p>
        <p>
          {copy(
            "At 300 DPI, 3.5 × 4.5 cm is approximately 413 × 531 pixels. At 200 DPI it is approximately 276 × 354 pixels. A 5 × 5 cm photo is not exactly 2 × 2 inches: two inches equals 5.08 cm.",
            "300 DPI पर 3.5 × 4.5 cm लगभग 413 × 531 पिक्सेल है। 200 DPI पर यह लगभग 276 × 354 पिक्सेल है। 5 × 5 cm फोटो ठीक 2 × 2 इंच नहीं होती: 2 इंच बराबर 5.08 cm है।",
          )}
        </p>
        <p>
          {copy(
            "For printing, use the intended DPI and print at Actual size (100%). Measure a trial print because printer settings can override the requested dimensions.",
            "छपाई के लिए ज़रूरी DPI चुनें और Actual size (100%) पर प्रिंट करें। एक नमूने का माप लें, क्योंकि प्रिंटर की सेटिंग माँगे गए आकार को बदल सकती है।",
          )}
        </p>
      </Card>
      <Card className="tool-guide">
        <ResizeFaqs faqs={hi ? hindiCalculatorFaqs : calculatorFaqs} />
      </Card>
    </ToolLayout>
  );
}
