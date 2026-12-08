import { Button } from "./ui.js";
import { useEffect, useRef, useState } from "react";
import { processImage } from "../src/processing.js";
import ImageManipulator from "./ImageManipulator.js";
import { useObjectUrl } from "./useObjectUrl.js";
import { useLocale } from "./Locale.js";
export function BlobImage({ blob, alt, ...props }) {
  const { t } = useLocale();
  const url = useObjectUrl(blob);
  return url ? (
    <img {...props} src={url} alt={alt ?? t("Image preview")} />
  ) : null;
}
export default function ImageEditor({
  files,
  id,
  values,
  onValues,
  busy,
  compact = false,
}) {
  const { t } = useLocale();
  const [result, setResult] = useState(null),
    [note, setNote] = useState(""),
    [updating, setUpdating] = useState(false),
    [compare, setCompare] = useState(false),
    [previewSize, setPreviewSize] = useState(null);
  const sourceOnly = id === "jpg-to-pdf";
  const hasManipulator = ["crop-image", "resize-image"].includes(id);
  const ResultContainer = hasManipulator ? "details" : "div";
  const previewQueue = useRef(Promise.resolve());
  useEffect(() => {
    let disposed = false;
    if (!sourceOnly && !busy) {
      setResult(null);
      setUpdating(true);
      setNote("Updating preview…");
    }
    const timer = setTimeout(() => {
      // Serialize large canvas operations; obsolete queued previews never run.
      previewQueue.current = previewQueue.current
        .catch(() => {})
        .then(async () => {
          if (disposed || sourceOnly || busy) return;
          setUpdating(true);
          setNote("Updating preview…");
          try {
            const blob = await processImage(id, files, values, true);
            if (!disposed) {
              setResult(blob);
              setNote(
                ["compress-image", "exam-photo"].includes(id)
                  ? "Layout preview; compression is applied when you process."
                  : "Preview updates as you edit.",
              );
            }
          } catch (e) {
            if (!disposed) {
              setResult(null);
              setNote(e.message);
            }
          } finally {
            if (!disposed) setUpdating(false);
          }
        });
    }, 250);
    return () => {
      disposed = true;
      clearTimeout(timer);
    };
  }, [id, files, values, busy, sourceOnly]);
  if (compact)
    return (
      <figure
        className="ui-live-preview"
        aria-label={t("Live output preview")}
        aria-busy={updating}
      >
        <figcaption>
          {t("Live output preview")}
          {previewSize?.blob === result &&
            t(" · {width} × {height} px", {
              width: previewSize.width,
              height: previewSize.height,
            })}
        </figcaption>
        <div className="image-edit-stage">
          {result && (
            <BlobImage
              blob={result}
              alt={t("Preview with current editing settings")}
              onLoad={(event) =>
                setPreviewSize({
                  blob: result,
                  width: event.currentTarget.naturalWidth,
                  height: event.currentTarget.naturalHeight,
                })
              }
            />
          )}
        </div>
        <p className="image-preview-note" role="status">
          {t(note)} {t("Apply this edit to update your download.")}
        </p>
      </figure>
    );
  return (
    <section
      id="image-previews"
      className={
        "image-previews " + (hasManipulator ? "ui-single-preview" : "")
      }
      aria-label={t("Image editing preview")}
    >
      {hasManipulator && (
        <ImageManipulator
          file={files[0]}
          kind={id}
          values={values}
          onValues={onValues}
          busy={busy}
          previewHeight={id === "resize-image" ? 220 : 380}
        />
      )}
      <ResultContainer
        className={hasManipulator ? "ui-preview-details" : undefined}
      >
        {hasManipulator && <summary>{t("Compare original & result")}</summary>}
        <section className="image-result-panel">
          <h2>
            {t(
              ["crop-image", "resize-image"].includes(id)
                ? "Result preview"
                : "Image preview",
            )}
          </h2>
          <details open={sourceOnly || undefined}>
            <summary>
              {t(
                sourceOnly
                  ? "Images in output order"
                  : files.length > 1
                    ? "Show original images"
                    : "Show original image",
              )}
            </summary>
            <div className="image-originals">
              {files.map((file, i) => (
                <figure key={i}>
                  <BlobImage
                    blob={file}
                    alt={t("Original: {name}", { name: file.name })}
                  />
                  <figcaption>{file.name}</figcaption>
                </figure>
              ))}
            </div>
          </details>
          {!sourceOnly && (
            <>
              <Button
                type="button"
                className="secondary compare-toggle"
                aria-pressed={compare}
                onClick={() => setCompare((v) => !v)}
              >
                {t(compare ? "Show result only" : "Compare before / after")}
              </Button>
              {files.length > 1 && id !== "join-images" && (
                <p className="preview-batch-note">
                  {t(
                    "Preview shows the first image. Settings apply to every image in the batch.",
                  )}
                </p>
              )}
              <div
                className={
                  "image-result-display" + (compare ? " before-after" : "")
                }
              >
                {compare && (
                  <figure>
                    <figcaption>{t("Before")}</figcaption>
                    <BlobImage
                      blob={files[0]}
                      alt={t("Original image before edits")}
                    />
                  </figure>
                )}
                <div className="image-edit-stage" aria-busy={updating}>
                  {compare && (
                    <span className="comparison-label">{t("After")}</span>
                  )}
                  {result && (
                    <BlobImage
                      blob={result}
                      alt={t("Preview with current editing settings")}
                    />
                  )}
                </div>
              </div>
              <p className="image-preview-note" role="status">
                {t(note)}
              </p>
            </>
          )}
        </section>
      </ResultContainer>
    </section>
  );
}
