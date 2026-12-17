import Link from "next/link";
import {
  indexablePhotoSizes,
  photoSizeHref,
  photoSizes,
} from "../src/photo-sizes.js";
import { useLocale } from "./Locale.js";
export default function PhotoSizeLinks({ exclude, compact = false }) {
  const { t, href } = useLocale();
  const sizes = compact ? indexablePhotoSizes : photoSizes;
  return (
    <nav
      className="exam-links exam-links-footer"
      aria-label={t("Common photo sizes")}
    >
      <h2>{t("Common photo sizes")}</h2>
      <ul>
        {compact && (
          <li>
            <Link prefetch={false} href={href("/resize-image")}>
              {t("Resize a photo in cm")}
            </Link>
          </li>
        )}
        {sizes
          .filter((s) => s.slug !== exclude)
          .map((s) => (
            <li key={s.slug}>
              <Link prefetch={false} href={href(photoSizeHref(s))}>
                {t("{width} × {height} cm", {
                  width: s.width,
                  height: s.height,
                })}
              </Link>
            </li>
          ))}
        <li>
          <Link href={href("/cm-to-pixels")}>
            {t("CM to pixels calculator")}
          </Link>
        </li>
      </ul>
    </nav>
  );
}
