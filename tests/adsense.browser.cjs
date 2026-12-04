const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const base = process.env.TEST_URL || "http://127.0.0.1:4173";
(async () => {
  const browser = await chromium.launch({
    headless: true,
    ...(process.env.CHROME_PATH
      ? { executablePath: process.env.CHROME_PATH }
      : {}),
  });
  try {
    const context = await browser.newContext();
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    for (const [slug, width, height] of [
      ["2x4-5-cm", "2", "4.5"],
      ["2-5x3-5-cm", "2.5", "3.5"],
      ["5x5-cm", "5", "5"],
      ["4x6-cm", "4", "6"],
      ["3x4-cm", "3", "4"],
      ["4-5x3-5-cm", "4.5", "3.5"],
    ]) {
      const response = await context.request.get(
        base + "/resize-image/" + slug,
        { maxRedirects: 0 },
      );
      assert.equal(response.status(), 301, slug);
      const location = response.headers().location;
      assert.equal(new URL(location, base).searchParams.get("preset"), slug);
      await page.goto(new URL(location, base).href);
      await page.waitForFunction(
        ({ width, height }) =>
          document.querySelector("#width")?.value === width &&
          document.querySelector("#height")?.value === height,
        { width, height },
      );
      assert.equal(await page.locator("#unit").inputValue(), "cm");
      assert.equal(
        await page.locator('link[rel="canonical"]').getAttribute("href"),
        "https://mydocpro.co.in/resize-image",
      );
    }
    // Query-only client navigation on the same route must apply the new preset.
    await page
      .locator('.site-footer a[href="/resize-image?preset=3x4-cm"]')
      .first()
      .click();
    await page.waitForFunction(
      () =>
        document.querySelector("#width")?.value === "3" &&
        document.querySelector("#height")?.value === "4",
    );
    for (const path of [
      "/hi/resize-image",
      "/hi/cm-to-pixels",
      "/hi/resize-image/3-5x4-5-cm",
      "/exam-photo/cuet-ug",
    ]) {
      const response = await context.request.get(base + path);
      assert.equal(response.status(), 200);
      const html = await response.text();
      assert.match(html, /name="robots" content="noindex, follow"/);
      assert.doesNotMatch(html, /<link[^>]*hrefLang=/i);
    }
    await page.goto(base + "/exam-photo/cuet-ug");
    assert.equal(
      await page.locator("#exam-prepare").count(),
      0,
      "unverified scaffold must not offer a guessed preset",
    );
    for (const slug of [
      "neet-ug",
      "jee-main",
      "upsc",
      "ssc",
      "ibps",
      "rrb-ntpc",
    ]) {
      await page.goto(base + "/exam-photo/" + slug);
      assert.equal(await page.locator("#exam-prepare").count(), 1);
      const schema = JSON.parse(
        await page.locator("#site-schema").textContent(),
      );
      assert.ok(
        schema["@graph"].find((x) => x["@type"] === "FAQPage").mainEntity
          .length >= 5,
      );
      assert.match(
        await page.locator("article").innerText(),
        /Requirements checked against/,
      );
    }
    await page.setViewportSize({ width: 320, height: 900 });
    await page.goto(base + "/guides/dpi-pixels-cm");
    const toc = page.getByRole("navigation", { name: "Table of contents" });
    assert.equal(
      await toc.locator("a:visible").count(),
      4,
      "all mobile TOC links remain visible",
    );
    assert.ok(
      await page
        .getByRole("navigation", { name: "Breadcrumb", exact: true })
        .getByRole("link", { name: "Guides", exact: true })
        .isVisible(),
    );
    await toc.locator("a").first().click();
    assert.ok(page.url().endsWith("#section-1"));
    const response = await context.request.get(base + "/guides/dpi-pixels-cm");
    const html = await response.text();
    assert.match(html, /Metadata is not new image detail/);
    assert.match(html, /"@type":"Article"/);
    const home = await (await context.request.get(base)).text();
    assert.doesNotMatch(home, /Preparing offline tools/);
    assert.doesNotMatch(home, /adsbygoogle|google-adsense-account/);
    assert.deepEqual(errors, []);
    console.log(
      "AdSense browser checks passed: six HTTP 301s, preset deep links/client navigation, noindex, exam scaffolds/FAQs, static article schema and no ad loader.",
    );
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
