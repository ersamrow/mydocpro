import { useEffect, useState } from "react";
import { readDensity, sniffKind } from "../src/exam-validation.js";
import { pixelsPerUnit } from "../src/image-dimensions.js";
import { useLocale } from "./Locale.js";

export default function OutputFacts({ blob, values = {}, id, dimensions }) {
  const { t } = useLocale();
  const [metadata, setMetadata] = useState(null);
  useEffect(() => {
    let active = true;
    blob
      .slice(0, 65536)
      .arrayBuffer()
      .then((buffer) => {
        const bytes = new Uint8Array(buffer);
        const kind = sniffKind(bytes);
        if (active) setMetadata({ blob, kind, dpi: readDensity(bytes, kind) });
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [blob]);
  const limit = Number(values.maxKB || values.target);
  const measured = metadata?.blob === blob ? metadata : null;
  const format = measured?.kind || blob.type.split("/")[1];
  const factor = pixelsPerUnit(values.unit, values.dpi);
  const requested = id === "resize-image" && dimensions && factor;
  const rows = [
    [
      t("File size"),
      (blob.size / 1000).toLocaleString(undefined, {
        maximumFractionDigits: 3,
      }) +
        " KB" +
        (limit ? " / " + limit + " KB" : ""),
      limit ? blob.size <= limit * 1000 : null,
    ],
    [
      t("Format"),
      format?.toUpperCase(),
      values.format?.startsWith("image/") && measured?.kind
        ? values.format === "image/" + measured.kind
        : null,
    ],
  ];
  if (dimensions)
    rows.push([
      t("Dimensions"),
      dimensions.join(" × ") + " px",
      requested
        ? dimensions[0] === Math.round(values.width * factor) &&
          dimensions[1] === Math.round(values.height * factor)
        : null,
    ]);
  if (measured?.dpi)
    rows.push([
      t("Resolution"),
      measured.dpi + " DPI",
      values.dpi ? measured.dpi === Number(values.dpi) : null,
    ]);
  return (
    <dl className="output-facts">
      {rows.map(([label, value, matches]) => (
        <div key={label} data-match={matches ?? undefined}>
          <dt>{label}</dt>
          <dd>
            {value}{" "}
            {matches != null && (
              <span>{matches ? "✓ " + t("Matches") : t("Check")}</span>
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
