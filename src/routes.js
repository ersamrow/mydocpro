import { articles } from "./data/guides.js";
import { guideSeo } from "./guide-seo.js";
import { tools } from "./tools.js";
import { sitePages } from "./site-content.js";
import { exams } from "./data/exams.js";
import { examSeo } from "./exam-seo.js";
import { pageSeo } from "./seo.js";
import { photoSizes, indexablePhotoSizes } from "./photo-sizes.js";
import { photoSizeSeo } from "./photo-size-seo.js";
import { hindiRouteIds } from "./localization.js";
import { hindiPageSeo } from "./localized-seo.js";

export const standardRouteIds = [
  "",
  ...tools.map((t) => t[0]),
  ...Object.keys(sitePages),
];
const documentLabels = {
  photo: "Photo",
  signature: "Signature",
  impressions: "Hand impressions",
  thumb: "Thumb impression",
  declaration: "Declaration",
  certificate: "Travel certificate",
};
export const examLinks = exams.map(
  ({ slug, shortName, documents, scaffold }) => ({
    slug,
    shortName,
    checklistOnly: Boolean(scaffold),
    description: documents.length
      ? documents
          .map(({ type, label }) => documentLabels[type] || label)
          .join(" · ")
      : "Upload checklist",
  }),
);
export const routeIds = [
  ...standardRouteIds,
  "guides",
  ...articles.map((a) => "guides/" + a.slug),
  ...examLinks.map(({ slug }) => "exam-photo/" + slug),
  ...indexablePhotoSizes.map(({ slug }) => "resize-image/" + slug),
  "cm-to-pixels",
  ...hindiRouteIds.map((id) => "hi" + (id ? "/" + id : "")),
];

export function publicPageSeo(id) {
  if (id === "guides" || id.startsWith("guides/")) return guideSeo(id.slice(7));
  if (id === "hi" || id.startsWith("hi/")) return hindiPageSeo(id.slice(3));
  const size = photoSizes.find(({ slug }) => id === "resize-image/" + slug);
  if (size) return photoSizeSeo(size);
  const exam = exams.find(({ slug }) => id === "exam-photo/" + slug);
  return exam ? examSeo(exam) : pageSeo(id);
}
