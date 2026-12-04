import { pageSeo, siteOrigin } from "./seo.js";
import { photoSizes, faqSchema } from "./photo-sizes.js";
import { photoSizeSeo } from "./photo-size-seo.js";
import { isHindiRoute, localizeHref } from "./localization.js";
import {
  hindiPageCopy,
  hindiPhotoSizeCopy,
  hindiHomeFaqs,
  hindiCalculatorFaqs,
  hindiResizeFaqs,
  hindiSizeFaqs,
} from "./hi-content.js";

export function hindiPageSeo(id = "") {
  if (!isHindiRoute(id)) throw new Error(`No Hindi page: ${id}`);
  const size = photoSizes.find(({ slug }) => id === `resize-image/${slug}`);
  const base = size ? photoSizeSeo(size) : pageSeo(id);
  const copy = size ? hindiPhotoSizeCopy(size) : hindiPageCopy[id];
  const url = siteOrigin + localizeHref("/" + id, "hi");
  const faqs = size
    ? hindiSizeFaqs(size)
    : id === ""
      ? hindiHomeFaqs
      : id === "cm-to-pixels"
        ? hindiCalculatorFaqs
        : hindiResizeFaqs;
  const graph = base.schema["@graph"]
    .filter((item) => item["@type"] !== "FAQPage")
    .map((item) => {
      if (item["@type"] === "WebSite")
        return { ...item, inLanguage: ["en", "hi"] };
      if (item["@type"] === "WebPage")
        return {
          ...item,
          "@id": url + "#webpage",
          url,
          name: copy.name,
          description: copy.description,
          inLanguage: "hi",
          ...(id ? { breadcrumb: { "@id": url + "#breadcrumb" } } : {}),
        };
      if (item["@type"] === "WebApplication")
        return {
          ...item,
          url,
          name: copy.name,
          description: copy.description,
          inLanguage: "hi",
        };
      if (item["@type"] === "BreadcrumbList")
        return {
          ...item,
          "@id": url + "#breadcrumb",
          itemListElement: item.itemListElement.map((crumb, index) => ({
            ...crumb,
            name:
              index === 0
                ? "MyDocPro"
                : size && index === 1
                  ? "फोटो का आकार बदलें"
                  : copy.name,
            item: siteOrigin + localizeHref(new URL(crumb.item).pathname, "hi"),
          })),
        };
      return item;
    });
  graph.push({ ...faqSchema(faqs), inLanguage: "hi" });
  return {
    ...base,
    ...copy,
    url,
    locale: "hi",
    // TODO: Re-index Hindi descendants after full translation and editorial review.
    robots: id ? "noindex, follow" : base.robots,
    schema: { ...base.schema, "@graph": graph },
  };
}
