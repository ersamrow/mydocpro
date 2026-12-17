import { pageSeo, siteOrigin } from "./seo.js";
import { sizePixels, sizeFaqs, faqSchema } from "./photo-sizes.js";
export function photoSizeSeo(size) {
  const base = pageSeo("resize-image");
  const name = `${size.label} Photo Resizer`;
  const url = `${siteOrigin}/resize-image/${size.slug}`;
  const description = `A ${size.label} photo is ${sizePixels(size, 200).join(" × ")} pixels at 200 DPI or ${sizePixels(size).join(" × ")} at 300 DPI. Preview the crop, set a KB limit and download for free.`;
  const graph = base.schema["@graph"]
    .map((item) => {
      if (item["@type"] === "WebPage")
        return {
          ...item,
          "@id": url + "#webpage",
          url,
          name,
          description,
          breadcrumb: { "@id": url + "#breadcrumb" },
        };
      if (item["@type"] === "WebApplication") return { ...item, url, name };
      if (item["@type"] === "BreadcrumbList")
        return {
          ...item,
          "@id": url + "#breadcrumb",
          itemListElement: [
            ...item.itemListElement,
            { "@type": "ListItem", position: 3, name: size.label, item: url },
          ],
        };
      return item;
    })
    .filter((item) => item["@type"] !== "FAQPage");
  return {
    ...base,
    name,
    title: name + " – 200 & 300 DPI | MyDocPro",
    description,
    url,
    schema: { ...base.schema, "@graph": [...graph, faqSchema(sizeFaqs(size))] },
  };
}
