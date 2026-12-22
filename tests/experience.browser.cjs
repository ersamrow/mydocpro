const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const path = require("node:path");

(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH,
  });
  try {
    const page = await browser.newPage({
      viewport: { width: 1280, height: 880 },
      serviceWorkers: "block",
      hasTouch: true,
    });
    const base = process.env.TEST_URL || "http://127.0.0.1:4173";
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    const capture = async (name) => {
      await page.screenshot({ path: "ui-audit/" + name + ".png" });
      assert.ok(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth + 1,
        ),
        name,
      );
    };
    await page.goto(base);
    await capture("home-wide");
    await page.getByRole("button", { name: /Signatures/ }).click();
    assert.equal(await page.locator("#grid .card").count(), 2);
    await page.locator(".exam-search").first().fill("rrb");
    await page
      .locator('.exam-links-grid a[href="/exam-photo/rrb-ntpc"]')
      .waitFor();
    await page.goto(base + "/resize-image");
    await page
      .locator("#upload")
      .setInputFiles(path.join(__dirname, "photo.png"));
    await page.locator("#unit").selectOption("px");
    await page.locator("#width").fill("300");
    await page.locator("#height").fill("400");
    await page.locator("#maxKB").fill("100");
    await page.locator(".inspect-open").first().click();
    await page
      .locator(".inspect-dialog[open]")
      .getByRole("button", { name: "Zoom in" })
      .click();
    assert.equal(
      await page
        .locator(".inspect-dialog[open] .inspect-media")
        .evaluate((el) => el.style.width),
      "125%",
    );
    const viewport = page.locator(".inspect-dialog[open] .inspect-viewport");
    await viewport.evaluate((target) => {
      const send = (type, end) =>
        target.dispatchEvent(
          new TouchEvent(type, {
            bubbles: true,
            touches: [100, end].map(
              (clientX, identifier) =>
                new Touch({ identifier, target, clientX, clientY: 120 }),
            ),
          }),
        );
      send("touchstart", 200);
      send("touchmove", 300);
      target.dispatchEvent(new TouchEvent("touchend", { bubbles: true }));
    });
    await viewport.locator('.inspect-media[style*="250%"]').waitFor();
    await page.keyboard.press("Escape");
    await page.locator("#process:enabled").click();
    await page
      .locator(".output-facts")
      .getByText(/300 × 400/)
      .waitFor();
    assert.equal(
      await page.locator('.output-facts [data-match="false"]').count(),
      0,
    );
    assert.ok(
      (await page.locator('.output-facts [data-match="true"]').count()) >= 2,
    );
    await page
      .locator(".output-facts")
      .evaluate((el) => el.scrollIntoView({ block: "center" }));
    await capture("resize-report");
    await page.setViewportSize({ width: 390, height: 844 });
    await page
      .locator(".output-facts")
      .evaluate((el) => el.scrollIntoView({ block: "center" }));
    await capture("resize-mobile");
    await page.goto(base);
    await page.locator('.recent-tools a[href="/resize-image"]').waitFor();
    await page.getByRole("button", { name: "Clear history" }).click();
    await capture("home-mobile");
    const favorite = page.locator(".footer-identity .google-source");
    assert.equal(
      await favorite.getAttribute("href"),
      "https://www.google.com/preferences/favorites?q=mydocpro.co.in",
    );
    await favorite.scrollIntoViewIfNeeded();
    await favorite.locator("img").evaluate((img) => img.decode());
    assert.ok(
      (await favorite.boundingBox()).y >=
        (await page
          .locator('.footer-identity a[href*="whatsapp.com"]')
          .evaluate((el) => el.getBoundingClientRect().bottom)),
    );
    await capture("footer-mobile");
    await page.goto(base + "/exam-photo/rrb-ntpc");
    await page.locator(".exam-review").waitFor();
    await capture("exam-mobile");
    assert.deepEqual(errors, []);
    console.log(
      "Filters, history, exam search, image zoom and output checks passed.",
    );
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
