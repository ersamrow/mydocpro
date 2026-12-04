import { articles } from "../src/data/guides.js";
import { exams } from "../src/data/exams.js";
import { stat } from "node:fs/promises";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { writeFile } from "node:fs/promises";
import { routeIds, publicPageSeo } from "../src/routes.js";
import { sitePages } from "../src/site-content.js";

const output = new URL("../public/", import.meta.url);
const indexableIds = routeIds.filter(
  (id) => !publicPageSeo(id).robots.includes("noindex"),
);
const pages = indexableIds.map(publicPageSeo);
const links = pages
  .slice(1)
  .map((page) => `- [${page.name}](${page.url}): ${page.description}`);
const markdown = [
  "# MyDocPro",
  "",
  "> " + pages[0].description,
  "",
  "## Tools and site information",
  "",
  ...links,
  "",
].join("\n");
// Use source history so rebuilding an unchanged site preserves modification dates.
const root = fileURLToPath(new URL("../", import.meta.url));
function contentDate(paths, firstPublished) {
  try {
    const dirty = execFileSync(
      "git",
      ["status", "--porcelain", "--", ...paths],
      { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] },
    ).trim();
    if (dirty) return firstPublished;
    return (
      execFileSync("git", ["log", "-1", "--format=%cs", "--", ...paths], {
        cwd: root,
        encoding: "utf8",
        stdio: ["ignore", "pipe", "ignore"],
      }).trim() || firstPublished
    );
  } catch {
    // Source archives may omit Git history.
    return firstPublished;
  }
}
function sourcePaths(id) {
  if (!id) return ["components/Home.js", "src/tools.js"];
  if (id === "hi") return ["components/HindiHome.js", "src/hi-content.js"];
  if (id === "guides") return ["pages/guides/index.js", "src/data/guides.js"];
  if (id.startsWith("guides/"))
    return ["src/data/guides.js", "components/GuidePage.js"];
  if (id.startsWith("exam-photo/"))
    return ["src/data/exams.js", "components/ExamLanding.js"];
  if (id.startsWith("resize-image/"))
    return ["src/size-editorial.js", "pages/resize-image/[slug].js"];
  if (id === "cm-to-pixels") return ["components/CmToPixels.js"];
  if (Object.hasOwn(sitePages, id))
    return ["components/ContentPages.js", "src/site-content.js"];
  return [
    "src/tool-guides.js",
    "src/tool-guide-details.js",
    "src/tool-limitations.js",
    "src/tool-faqs.js",
    "components/ToolGuide.js",
    ...(id === "resize-image" ? ["components/ResizeImageGuide.js"] : []),
  ];
}
const entries = await Promise.all(
  indexableIds.map(async (id, index) => {
    const article = articles.find((a) => id === "guides/" + a.slug);
    const exam = exams.find((e) => id === "exam-photo/" + e.slug);
    const paths = sourcePaths(id);
    // Explicit editorial dates win. Otherwise use the latest commit touching this
    // page's content dependencies; source archives use file modification dates.
    const mtimes = await Promise.all(
      paths.map(async (path) =>
        (await stat(new URL("../" + path, import.meta.url))).mtime
          .toISOString()
          .slice(0, 10),
      ),
    );
    const date =
      article?.updated ||
      exam?.updated ||
      contentDate(paths, mtimes.sort().at(-1));
    return `  <url><loc>${pages[index].url}</loc><lastmod>${date}</lastmod></url>`;
  }),
);
await Promise.all([
  writeFile(new URL("index.md", output), markdown),
  writeFile(new URL("llms.txt", output), markdown),
  writeFile(
    new URL("robots.txt", output),
    "User-agent: *\nContent-Signal: search=yes, ai-train=no\nAllow: /\nSitemap: https://mydocpro.co.in/sitemap.xml\n",
  ),
  writeFile(
    new URL("sitemap.xml", output),
    [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      ...entries,
      "</urlset>",
      "",
    ].join("\n"),
  ),
]);
