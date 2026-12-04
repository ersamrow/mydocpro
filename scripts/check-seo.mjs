import { readFile, readdir, access, writeFile } from "node:fs/promises";
import path from "node:path";
import { existsSync } from "node:fs";
import { chromium } from "playwright";
import { routeIds } from "../src/routes.js";
import { siteOrigin } from "../src/seo.js";
import { removedPhotoSizes } from "../src/photo-sizes.js";

const root = process.cwd();
const output = path.join(root, ".next/server/pages");
async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  return (
    await Promise.all(
      entries.map((e) =>
        e.isDirectory()
          ? walk(path.join(dir, e.name))
          : [path.join(dir, e.name)],
      ),
    )
  ).flat();
}
const htmlFiles = (await walk(output)).filter((f) => f.endsWith(".html"));
const executablePath =
  process.env.CHROME_PATH ||
  (process.platform === "win32"
    ? [
        "C:/Program Files/Google/Chrome/Application/chrome.exe",
        "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
      ].find(existsSync)
    : undefined);
const browser = await chromium.launch({
  headless: true,
  ...(executablePath ? { executablePath } : {}),
});
const records = [];
try {
  const page = await browser.newPage();
  await page.route("**/*", (route) => route.abort());
  for (const file of htmlFiles) {
    const relative = path
      .relative(output, file)
      .replaceAll("\\", "/")
      .replace(/\.html$/, "");
    const pathname = relative === "index" ? "/" : "/" + relative;
    const html = await readFile(file, "utf8");
    const data = await page.evaluate((html) => {
      // Detached parsing: no hydration, no scripts and no content fetched from a server.
      const doc = new DOMParser().parseFromString(html, "text/html");
      const links = [...doc.querySelectorAll("a[href]")].map((a) =>
        a.getAttribute("href"),
      );
      const ids = [...doc.querySelectorAll("[id]")].map((el) => el.id);
      const roots = [
        ...doc.querySelectorAll("main, section.ui-tool-layout"),
      ].filter(
        (el) => !el.parentElement?.closest("main, section.ui-tool-layout"),
      );
      const text = roots
        .map((el) => {
          const clone = el.cloneNode(true);
          clone
            .querySelectorAll(
              "script,style,nav,aside,header,footer,button,form,select,input,svg,canvas,[hidden],[aria-hidden=true]",
            )
            .forEach((n) => n.remove());
          clone
            .querySelectorAll("p,li,h1,h2,h3,h4,td,th,summary")
            .forEach((n) => n.append(" "));
          return clone.textContent;
        })
        .join(" ")
        .replace(/\s+/g, " ")
        .trim();
      return {
        title: doc.querySelector("title")?.textContent || "",
        description:
          doc.querySelector('meta[name="description"]')?.content || "",
        canonical:
          doc.querySelector('link[rel="canonical"]')?.getAttribute("href") ||
          "",
        noindex: /noindex/i.test(
          doc.querySelector('meta[name="robots"]')?.content || "",
        ),
        words: text ? text.split(/\s+/).length : 0,
        links,
        ids,
        loadingPlaceholder: text.includes("Preparing offline tools"),
      };
    }, html);
    records.push({ pathname, ...data });
  }
} finally {
  await browser.close();
}
const byPath = new Map(records.map((r) => [r.pathname, r]));
const indexable = records.filter(
  (r) => !r.noindex && !["/404", "/500"].includes(r.pathname),
);
const sitemap = await readFile("public/sitemap.xml", "utf8");
const sitemapPaths = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(
  (m) => new URL(m[1]).pathname,
);
const removed = new Set(
  removedPhotoSizes.map((s) => "/resize-image/" + s.slug),
);
const issues = [];
for (const key of ["title", "description"]) {
  const grouped = new Map();
  for (const r of records.filter((r) =>
    routeIds.includes(r.pathname.slice(1)),
  )) {
    if (!r[key]) issues.push(`Missing ${key}: ${r.pathname}`);
    const previous = grouped.get(r[key]);
    if (previous) issues.push(`Duplicate ${key}: ${previous}, ${r.pathname}`);
    else grouped.set(r[key], r.pathname);
  }
}
for (const r of indexable) {
  if (r.words < 300)
    issues.push(`Thin main content (${r.words} words): ${r.pathname}`);
  if (!r.canonical) issues.push(`Missing canonical: ${r.pathname}`);
  else if (r.canonical !== siteOrigin + r.pathname)
    issues.push(`Non-self canonical: ${r.pathname} -> ${r.canonical}`);
  if (!sitemapPaths.includes(r.pathname))
    issues.push(`Indexable page missing from sitemap: ${r.pathname}`);
  if (r.loadingPlaceholder)
    issues.push(`Loading placeholder in HTML: ${r.pathname}`);
}
for (const pathname of sitemapPaths) {
  if (removed.has(pathname) || !byPath.has(pathname))
    issues.push(`Non-200/missing URL in sitemap: ${pathname}`);
  else if (byPath.get(pathname).noindex)
    issues.push(`Noindexed URL in sitemap: ${pathname}`);
}
for (const id of routeIds)
  if (!byPath.has("/" + id))
    issues.push(`Expected route missing from built HTML: /${id}`);
const seen = new Set();
for (const r of records)
  for (const href of r.links) {
    if (!href || /^(mailto:|tel:|javascript:|data:|blob:)/.test(href)) continue;
    let url;
    try {
      url = new URL(href, siteOrigin + r.pathname);
    } catch {
      continue;
    }
    if (url.origin !== siteOrigin) continue;
    const pathname = decodeURIComponent(url.pathname).replace(/\/$/, "") || "/";
    if (removed.has(pathname)) {
      issues.push(`Internal link to redirect: ${r.pathname} -> ${href}`);
      continue;
    }
    const target = byPath.get(pathname);
    if (!target) {
      if (pathname.startsWith("/api/")) continue;
      try {
        await access(path.join(root, "public", pathname.slice(1)));
      } catch {
        const key = r.pathname + " -> " + href;
        if (!seen.has(key)) {
          issues.push(`Broken internal link: ${key}`);
          seen.add(key);
        }
      }
    } else if (
      url.hash &&
      !target.ids.includes(decodeURIComponent(url.hash.slice(1)))
    ) {
      // Home category hashes are client-side filter states, not anchor targets.
      if (
        pathname === "/" &&
        ["#image", "#pdf", "#special", "#all"].includes(url.hash)
      )
        continue;
      issues.push(`Broken fragment: ${r.pathname} -> ${href}`);
    }
  }
const report = {
  generatedFrom: ".next/server/pages (static HTML; JavaScript not executed)",
  pages: records.length,
  indexablePages: indexable.length,
  sitemapUrls: sitemapPaths.length,
  issues: [...new Set(issues)],
  wordCounts: Object.fromEntries(indexable.map((r) => [r.pathname, r.words])),
};
await writeFile("seo-report.json", JSON.stringify(report, null, 2) + "\n");
console.log(
  `SEO audit: ${records.length} HTML pages; ${indexable.length} indexable; ${sitemapPaths.length} sitemap URLs.`,
);
console.log(
  report.issues.length
    ? report.issues.join("\n")
    : "PASS: zero duplicate titles/descriptions, thin indexable pages, missing/non-self canonicals, sitemap exclusions, or broken internal links.",
);
process.exitCode = report.issues.length ? 1 : 0;
