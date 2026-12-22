import { useRef, useState } from "react";
import { Button } from "./ui.js";
import { useLocale } from "./Locale.js";

// Zoom only the displayed copy. The crop and exported pixels stay unchanged.
export default function PreviewZoom({ children }) {
  const [scale, setScale] = useState(1);
  const gesture = useRef(null);
  const pan = useRef(null);
  const { t } = useLocale();
  const zoom = (n) => setScale(Math.min(4, Math.max(1, n)));
  function distance([a, b]) {
    return Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
  }
  return (
    <>
      <div className="inspect-controls">
        <Button
          aria-label={t("Zoom out")}
          disabled={scale <= 1}
          onClick={() => zoom(scale - 0.25)}
        >
          −
        </Button>
        <Button onClick={() => zoom(1)} aria-label={t("Reset zoom")}>
          {Math.round(scale * 100)}%
        </Button>
        <Button
          aria-label={t("Zoom in")}
          disabled={scale >= 4}
          onClick={() => zoom(scale + 0.25)}
        >
          +
        </Button>
      </div>
      <div
        className="inspect-viewport"
        onTouchStart={(e) => {
          const { clientX, clientY } = e.touches[0];
          pan.current = [
            clientX + e.currentTarget.scrollLeft,
            clientY + e.currentTarget.scrollTop,
          ];
          if (e.touches.length === 2)
            gesture.current = scale / Math.max(1, distance(e.touches));
        }}
        onTouchMove={(e) => {
          if (pan.current && e.touches.length === 1) {
            e.currentTarget.scrollLeft = pan.current[0] - e.touches[0].clientX;
            e.currentTarget.scrollTop = pan.current[1] - e.touches[0].clientY;
          }
          if (gesture.current && e.touches.length === 2)
            zoom(gesture.current * distance(e.touches));
        }}
        onTouchCancel={() => {
          pan.current = null;
          gesture.current = null;
        }}
        onTouchEnd={() => {
          pan.current = null;
          gesture.current = null;
        }}
      >
        <div
          className="inspect-media"
          style={{ width: scale * 100 + "%", height: scale * 100 + "%" }}
        >
          {children}
        </div>
      </div>
    </>
  );
}
