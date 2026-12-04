import { useCallback, useEffect, useRef, useState } from "react";
import { defaults, fields } from "../src/tool-settings.js";
import { resizeUnitPatch } from "../src/settings-ui.js";
import { resizeFieldProps } from "../src/image-dimensions.js";
import { useRouter } from "next/router";
import { photoSizes, sizeSettings } from "../src/photo-sizes.js";
const prefix = "mydocpro:preferences:";
function safePreferences(id, raw) {
  const result = {};
  const legacyBackground =
    id === "white-background" && raw?.backgroundMode !== "edge-connected";
  for (const f of fields(id)) {
    if (legacyBackground && f.id === "threshold") continue;
    const v = raw?.[f.id];
    if (typeof v !== "string") continue;
    if (f.options?.some(([value]) => value === v)) result[f.id] = v;
    else if (
      ["number", "range"].includes(f.type) &&
      v.trim() &&
      Number.isFinite(+v) &&
      +v >=
        (id === "resize-image"
          ? (resizeFieldProps(f.id, raw).min ?? f.min)
          : f.min) &&
      +v <= f.max
    )
      result[f.id] = v;
  }
  if (id === "white-background") result.backgroundMode = "edge-connected";
  return result;
}
export default function useToolSettings(
  id,
  onEdit,
  initialSettings,
  storageId = id,
) {
  const router = useRouter();
  const [values, setValuesState] = useState(() => ({
      ...defaults(id),
      ...initialSettings,
    })),
    [remember, setRemember] = useState(false),
    [loaded, setLoaded] = useState(false),
    [canUndo, setCanUndo] = useState(false),
    [storageNote, setStorageNote] = useState("");
  const current = useRef(values),
    history = useRef([]),
    lastEdit = useRef(0),
    editRef = useRef(onEdit);
  editRef.current = onEdit;
  const setValues = useCallback((update) => {
    const next =
      typeof update === "function" ? update(current.current) : update;
    current.current = next;
    setValuesState(next);
  }, []);
  useEffect(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem(prefix + storageId) || "null",
      );
      if (saved) {
        setValues((v) => ({
          ...v,
          ...safePreferences(id, saved),
          ...initialSettings,
        }));
        setRemember(true);
      }
    } catch {
      setStorageNote("Saved preferences could not be loaded.");
    }
    setLoaded(true);
  }, [id, storageId, setValues]);
  useEffect(() => {
    if (!loaded || !router.isReady || id !== "resize-image") return;
    const size = photoSizes.find((s) => s.slug === router.query.preset);
    if (size) setValues((v) => ({ ...v, ...sizeSettings(size) }));
  }, [loaded, router.isReady, router.query.preset, id, setValues]);
  useEffect(() => {
    if (!loaded) return;
    try {
      if (remember)
        localStorage.setItem(
          prefix + storageId,
          JSON.stringify(safePreferences(id, values)),
        );
      else localStorage.removeItem(prefix + storageId);
    } catch {
      setStorageNote(
        "Browser storage is unavailable; changes apply only to this session.",
      );
    }
  }, [id, storageId, values, remember, loaded]);
  const onValues = useCallback(
    (patch) => {
      const next = {
        ...current.current,
        ...(id === "resize-image"
          ? resizeUnitPatch(current.current, patch)
          : patch),
      };
      if (JSON.stringify(next) === JSON.stringify(current.current)) return;
      const now = Date.now();
      if (now - lastEdit.current > 600 || !history.current.length) {
        history.current.push(current.current);
        history.current = history.current.slice(-30);
      }
      lastEdit.current = now;
      setCanUndo(true);
      setValues(next);
      editRef.current();
    },
    [id, setValues],
  );
  const undo = () => {
    const previous = history.current.pop();
    if (previous) {
      setValues(previous);
      setCanUndo(history.current.length > 0);
      lastEdit.current = 0;
      editRef.current();
    }
  };
  const reset = () => {
    history.current.push(current.current);
    setCanUndo(true);
    lastEdit.current = 0;
    setValues({
      ...defaults(id),
      ...initialSettings,
      ...(id === "name-date"
        ? { date: new Date().toISOString().slice(0, 10) }
        : {}),
    });
    setRemember(false);
    editRef.current();
    setStorageNote(
      "Defaults restored; saved preferences for this tool cleared.",
    );
  };
  return {
    values,
    setValues,
    onValues,
    remember,
    setRemember,
    canUndo,
    undo,
    reset,
    storageNote,
  };
}
