import { useState } from "react";
import { useLocale } from "./Locale.js";
export default function ExamLinks({
  exams,
  footer = false,
  checklists = false,
}) {
  const { locale, t } = useLocale();
  const [search, setSearch] = useState("");
  const links = exams?.filter((exam) => exam.checklistOnly === checklists);
  if (!links?.length) return null;
  if (checklists)
    return (
      <nav
        className="exam-links exam-links-footer"
        aria-label="Upload checklists"
      >
        <h2>More application checklists</h2>
        <p>
          These pages link to the official instructions. Use the dimensions in
          your notice to set up the resizer manually.
        </p>
        <ul>
          {links.map(({ slug, shortName }) => (
            <li key={slug}>
              <a href={"/exam-photo/" + slug}>{shortName}</a>
            </li>
          ))}
        </ul>
      </nav>
    );
  const matches = links.filter(({ shortName, slug }) =>
    (shortName + " " + slug)
      .toLowerCase()
      .includes(search.trim().toLowerCase()),
  );
  const heading =
    t(footer ? "Exam photo and signature tools" : "Choose your exam") +
    (locale === "hi" ? " (English)" : "");
  return (
    <nav
      className={
        footer ? "exam-links exam-links-footer" : "exam-links exam-links-grid"
      }
      aria-label={heading}
    >
      <h2>{heading}</h2>
      {!footer && (
        <input
          className="exam-search"
          type="search"
          placeholder={t("Search exams by name")}
          aria-label={t("Search exams by name")}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      )}
      {!matches.length && (
        <p role="status">{t("No matching exams. Try a shorter name.")}</p>
      )}
      <ul>
        {matches.map(({ slug, shortName, description }) => (
          <li key={slug}>
            <a href={"/exam-photo/" + slug}>
              {footer ? (
                shortName
              ) : (
                <>
                  <span className="exam-link-content">
                    <strong>{shortName}</strong>
                    <span>
                      {description
                        ?.split(" · ")
                        .map((part) => t(part))
                        .join(" · ")}
                    </span>
                  </span>
                  <span className="exam-link-arrow" aria-hidden="true">
                    →
                  </span>
                </>
              )}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
