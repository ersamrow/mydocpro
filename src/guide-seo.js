import { siteOrigin } from "./seo.js";
import { articles } from "./data/guides.js";
export function guideSeo(slug) {
  const article = articles.find((a) => a.slug === slug);
  const title = article?.title || "Practical photo and PDF guides";
  const description =
    article?.description ||
    "Learn to prepare readable photos, signatures and PDF attachments: practical checks for dimensions, file size, background, printing and application uploads.";
  const url = siteOrigin + "/guides" + (article ? "/" + article.slug : "");
  return {
    known: true,
    name: title,
    title: title + " | MyDocPro",
    description,
    url,
    robots: "index,follow,max-image-preview:large",
    schema: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: siteOrigin + "/",
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Guides",
              item: siteOrigin + "/guides",
            },
            ...(article
              ? [{ "@type": "ListItem", position: 3, name: title, item: url }]
              : []),
          ],
        },
        ...(article
          ? [
              {
                "@type": "Article",
                headline: title,
                description,
                datePublished: article.published,
                dateModified: article.updated,
                author: { "@type": "Person", name: article.author },
                mainEntityOfPage: url,
                publisher: { "@type": "Organization", name: "MyDocPro" },
              },
            ]
          : []),
      ],
    },
  };
}
