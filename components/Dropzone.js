import { useId, useState } from "react";
import { Upload } from "lucide-react";
import { Button } from "./ui.js";
import styles from "./Dropzone.module.css";
import { useLocale } from "./Locale.js";

export default function Dropzone({
  id,
  inputRef,
  hidden = false,
  disabled = false,
  accept,
  multiple = false,
  onFiles,
  title = "Choose files or drop them here",
  hint,
  buttonLabel = "Choose files",
  className = "",
}) {
  const { t } = useLocale();
  const generatedId = useId();
  const inputId = id || generatedId;
  const hintId = `${inputId}-hint`;
  const [dragging, setDragging] = useState(false);

  return (
    <label
      className={`shared-dropzone ${styles.zone} ${dragging ? styles.dragging : ""} ${className}`}
      htmlFor={inputId}
      hidden={hidden}
      aria-disabled={disabled}
      onDragOver={(event) => {
        event.preventDefault();
        if (!disabled) setDragging(true);
      }}
      onDragLeave={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget))
          setDragging(false);
      }}
      onDrop={(event) => {
        event.preventDefault();
        setDragging(false);
        if (!disabled && event.dataTransfer.files.length) {
          onFiles(Array.from(event.dataTransfer.files));
        }
      }}
    >
      <Upload className={styles.icon} aria-hidden="true" />
      <span className={styles.copy}>
        <strong className="dropzone-desktop-title">{t(title)}</strong>
        <strong className="dropzone-touch-title">{t(buttonLabel)}</strong>
        {hint && <span id={hintId}>{t(hint)}</span>}
      </span>
      <input
        ref={inputRef}
        id={inputId}
        className={styles.input}
        type="file"
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        aria-label={t(buttonLabel)}
        aria-describedby={hint ? hintId : undefined}
        onChange={(event) => {
          const files = Array.from(event.target.files || []);
          event.target.value = "";
          if (!disabled && files.length) onFiles(files);
        }}
      />
      <Button
        as="span"
        variant="primary"
        className={styles.button}
        aria-hidden="true"
      >
        {t(buttonLabel)} <span>＋</span>
      </Button>
    </label>
  );
}
