import { Button, Card, ActionBar, FileRow } from "./ui.js";
import { useCallback, useEffect, useRef, useState } from "react";
import PdfEditor from "./PdfEditor.js";
import { useObjectUrl } from "./useObjectUrl.js";
import { validateFiles } from "../src/tool-settings.js";
import { inspectFiles } from "../src/file-validation.js";
import { processPdf } from "../src/processing.js";
import { trackToolComplete, trackToolDownload } from "./analytics.js";

const values = { pages: "all", rotation: "0" };
const noSettings = () => {};
export default function PdfWorkbench({
  files,
  onFilesChange,
  onWorkingChange,
}) {
  const [pdf, setPdf] = useState({ entries: [], ready: false, error: "" });
  const [busy, setBusy] = useState(false),
    [status, setStatus] = useState("");
  const [result, setResult] = useState(null),
    url = useObjectUrl(result);
  const abort = useRef(null),
    alive = useRef(true),
    lock = useRef(false);
  const updatePdf = useCallback((next) => {
    setPdf(next);
    setResult(null);
    setStatus("");
  }, []);
  const selected = pdf.entries.filter((e) => e.selected !== false);
  const loading = files.length > 0 && !pdf.ready && !pdf.error;
  useEffect(() => {
    onWorkingChange(busy || loading);
  }, [busy, loading, onWorkingChange]);
  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
      abort.current?.abort();
    };
  }, []);
  useEffect(() => {
    setResult(null);
  }, [pdf.entries, files]);
  useEffect(() => {
    if (!files.length) setPdf({ entries: [], ready: false, error: "" });
  }, [files]);
  async function add(incoming) {
    if (!incoming.length || lock.current || loading) return;
    lock.current = true;
    setBusy(true);
    setStatus("Checking PDFs…");
    try {
      const next = validateFiles(Array.from(incoming), files, {
        pdf: true,
        multi: true,
      });
      await inspectFiles(Array.from(incoming), true);
      if (alive.current) {
        onFilesChange(next);
        setStatus(
          "New pages are appended. Uncheck any pages you do not want to include.",
        );
      }
    } catch (e) {
      if (alive.current) setStatus(e.message);
    } finally {
      lock.current = false;
      if (alive.current) setBusy(false);
    }
  }
  async function download() {
    if (busy || loading || !pdf.ready || !selected.length || lock.current)
      return;
    lock.current = true;
    setBusy(true);
    setResult(null);
    abort.current = new AbortController();
    try {
      let output;
      await processPdf(
        "pdf-workbench",
        files,
        {},
        {
          order: selected,
          signal: abort.current.signal,
          onStatus: (s) => alive.current && setStatus(s),
          onOutput: (b) => {
            output = b;
          },
        },
      );
      if (alive.current && !abort.current.signal.aborted && output?.size) {
        setResult(output);
        trackToolComplete("pdf-toolkit");
        setStatus(
          `${selected.length} selected pages ready to download in the order shown.`,
        );
      }
    } catch (e) {
      if (alive.current)
        setStatus(
          e.name === "AbortError"
            ? "Cancelled. Your page edits are kept."
            : e.message,
        );
    } finally {
      lock.current = false;
      if (alive.current) setBusy(false);
    }
  }
  return (
    <Card className="pdf-workbench" aria-label="PDF page workspace">
      <div className="pdf-workbench-heading">
        <div>
          <span className="eyebrow">YOUR PDF WORKSPACE</span>
          <h2>Arrange pages, then download</h2>
        </div>
        {files.length > 0 && (
          <span className="pdf-ready-count">
            {files.length} {files.length === 1 ? "PDF" : "PDFs"} ·{" "}
            {pdf.entries.length} {pdf.entries.length === 1 ? "page" : "pages"}
          </span>
        )}
      </div>
      <ol className="pdf-workbench-steps workflow-steps">
        <li aria-current={!files.length ? "step" : undefined}>1. Add PDFs</li>
        <li aria-current={files.length && !result ? "step" : undefined}>
          2. Choose & arrange pages
        </li>
        <li aria-current={result ? "step" : undefined}>3. Download</li>
      </ol>
      <p>
        Add one or more PDFs. Check the pages to keep, move them into order, and
        rotate any page.
      </p>
      <label
        className={"pdf-workbench-upload" + (files.length ? " has-pdfs" : "")}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          add(e.dataTransfer.files);
        }}
      >
        <strong>
          {files.length ? "Add more PDFs" : "Choose PDFs or drop them here"}
        </strong>
        <span>Up to 100 MB and 300 pages total</span>
        <input
          id="workbench-upload"
          type="file"
          multiple
          accept="application/pdf,.pdf"
          disabled={busy || loading}
          onChange={(e) => {
            add(e.target.files);
            e.target.value = "";
          }}
        />
      </label>
      {files.length > 0 && (
        <>
          <details className="pdf-source-manager">
            <summary>
              Manage uploaded files <span>{files.length} files</span>
            </summary>
            <p className="pdf-task-help">
              Existing pages keep their order, rotation and selection. Changing
              source files clears undo history.
            </p>
            <ul className="pdf-source-list">
              {files.map((file, i) => (
                <FileRow key={i}>
                  <span>
                    {i + 1}. {file.name}
                  </span>
                  <Button
                    disabled={busy || loading}
                    onClick={() =>
                      onFilesChange(files.filter((_, n) => n !== i))
                    }
                    aria-label={`Remove ${file.name}`}
                  >
                    Remove
                  </Button>
                </FileRow>
              ))}
            </ul>
          </details>
          <div className="pdf-selection-heading">
            <h3>Your pages</h3>
            <span>
              {selected.length} selected ·{" "}
              {pdf.entries.length - selected.length} excluded
            </span>
          </div>
          <PdfEditor
            files={files}
            id="pdf-workbench"
            values={values}
            onValues={noSettings}
            busy={busy}
            pdf={pdf}
            onPdf={updatePdf}
          />
        </>
      )}
      <p role="status">{status}</p>
      {files.length > 0 && (
        <ActionBar className="pdf-workbench-actions process-actions">
          <strong>
            {selected.length} of {pdf.entries.length} pages selected
            {result && " · PDF · " + (result.size / 1000).toFixed(1) + " KB"}
          </strong>
          {!result && (
            <Button
              variant="primary"
              disabled={
                busy || loading || !pdf.ready || !selected.length || !!pdf.error
              }
              onClick={download}
            >
              Create PDF from selected pages
            </Button>
          )}
          {busy && abort.current && (
            <Button onClick={() => abort.current.abort()}>Cancel</Button>
          )}
          {result && url && (
            <Button
              as="a"
              variant="primary"
              href={url}
              download="edited-pages.pdf"
              onClick={(event) => trackToolDownload(event, "pdf-toolkit")}
            >
              Download PDF – free
            </Button>
          )}
        </ActionBar>
      )}
    </Card>
  );
}
