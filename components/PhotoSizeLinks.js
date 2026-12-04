import { photoSizeHref } from "../src/photo-sizes.js";
import Link from "next/link";
import { photoSizes } from "../src/photo-sizes.js";
import { useLocale } from "./Locale.js";
export default function PhotoSizeLinks({ exclude }) {
  const { t, href } = useLocale();
  return (
    <nav
      className="exam-links exam-links-footer"
      aria-label={t("Common photo sizes")}
    >
      <h2>{t("Common photo sizes")}</h2>
      <ul>
        {photoSizes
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
