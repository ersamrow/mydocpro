const { chromium } = require("playwright");
const { PDFDocument } = require("pdf-lib");
const assert = require("node:assert/strict");
const path = require("node:path");
(async () => {
  const browser = await chromium.launch({
    headless: true,
    ...(process.env.CHROME_PATH
      ? { executablePath: process.env.CHROME_PATH }
      : {}),
  });
  try {
    const page = await browser.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    const base = process.env.TEST_URL || "http://127.0.0.1:4173";
    const photo = path.join(__dirname, "photo.png");
    async function downloadedBytes(selector) {
      const link = page.locator(selector).first();
      await link.waitFor({ timeout: 60000 });
      return Buffer.from(
        await link.evaluate(async (a) =>
          Array.from(new Uint8Array(await (await fetch(a.href)).arrayBuffer())),
        ),
      );
    }
    await page.goto(base + "/scan-pdf");
    await page.locator("input[type=file][multiple]").setInputFiles(photo);
    await page.getByRole("button", { name: "Create PDF", exact: true }).click();
    const scan = await PDFDocument.load(await downloadedBytes("a[download]"));
    assert.equal(scan.getPageCount(), 1);
    await page.goto(base + "/sign-pdf");
    await page
      .locator("input[type=file]")
      .first()
      .setInputFiles(path.join(__dirname, "one-page.pdf"));
    await page
      .getByRole("button", { name: "Add check mark", exact: true })
      .click();
    await page
      .locator(".sp-layer")
      .first()
      .click({ position: { x: 80, y: 80 } });
    await page
      .getByRole("button", { name: "Create signed PDF", exact: true })
      .click();
    const signed = await PDFDocument.load(await downloadedBytes("a[download]"));
    assert.equal(signed.getPageCount(), 1);
    await page.goto(base + "/remove-background");
    await page.locator("#upload").setInputFiles(photo);
    await page.locator("#process:enabled").click();
    const cutout = await downloadedBytes(
      "#outputs a[download], .process-actions a[download]",
    );
    assert.ok(cutout.length > 100);
    await page.goto(base + "/exam-photo/neet-ug");
    await page
      .locator("#exam-prepare input[type=file]")
      .first()
      .setInputFiles(photo);
    await page
      .getByRole("button", { name: "Prepare JPG", exact: true })
      .click();
    const exam = await downloadedBytes("#exam-prepare a[download]");
    assert.equal(exam[0], 255);
    assert.equal(exam[1], 216);
    assert.ok(exam.length >= 10000 && exam.length <= 200000);
    assert.deepEqual(errors, []);
    console.log(
      "Dedicated tools passed: scanned PDF export, signed PDF export, on-device background removal and NEET JPEG preparation.",
    );
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
