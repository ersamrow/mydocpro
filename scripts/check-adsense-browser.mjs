import { spawn } from "node:child_process";
import { createServer } from "node:net";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { chromium } from "playwright";
const env = { ...process.env };
if (!env.CHROME_PATH && process.platform === "win32")
  env.CHROME_PATH = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const socket = createServer();
await new Promise((resolve) => socket.listen(0, "127.0.0.1", resolve));
const port = socket.address().port;
await new Promise((resolve) => socket.close(resolve));
env.TEST_URL = `http://127.0.0.1:${port}`;
const server = spawn(
  process.execPath,
  [
    "node_modules/next/dist/bin/next",
    "start",
    "--hostname",
    "127.0.0.1",
    "--port",
    String(port),
  ],
  { env, windowsHide: true, stdio: ["ignore", "pipe", "pipe"] },
);
let logs = "";
server.stdout.on("data", (data) => (logs += data));
server.stderr.on("data", (data) => (logs += data));
const results = [];
try {
  let ready = false;
  for (let attempt = 0; attempt < 60; attempt++) {
    try {
      ready = (await fetch(env.TEST_URL)).ok;
    } catch {}
    if (ready) break;
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
  if (!ready) throw Error("Preview did not start: " + logs);
  const selected = process.argv.slice(2);
  for (const file of selected.length
    ? selected
    : [
        "adsense",
        "pdf-previews",
        "next",
        "all-tools",
        "resize-presets",
        "combined",
        "dedicated-tools",
        "ui",
      ]) {
    console.log(`Checking ${file} browser workflow...`);
    const code = await new Promise((resolve, reject) => {
      const child = spawn(process.execPath, [`tests/${file}.browser.cjs`], {
        env,
        windowsHide: true,
        stdio: "inherit",
      });
      child.on("error", reject);
      child.on("exit", resolve);
    });
    results.push({ test: file, passed: code === 0 });
    if (code !== 0) process.exitCode = 1;
  }
  await mkdir("ui-audit/adsense", { recursive: true });
  const browser = await chromium.launch({
    headless: true,
    ...(env.CHROME_PATH ? { executablePath: env.CHROME_PATH } : {}),
  });
  try {
    const page = await browser.newPage();
    for (const [name, url, width] of [
      ["guide-mobile", "/guides/dpi-pixels-cm", 390],
      ["about-desktop", "/about", 1440],
      ["size-mobile", "/resize-image/2x2-5-cm", 390],
    ]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(env.TEST_URL + url);
      await page.screenshot({
        path: `ui-audit/adsense/${name}.png`,
        fullPage: true,
      });
    }
  } finally {
    await browser.close();
  }
  const previous = selected.length
    ? JSON.parse(
        await readFile("ui-audit/adsense/browser-results.json", "utf8").catch(
          () => "[]",
        ),
      )
    : [];
  const latest = [
    ...previous.filter((item) => !selected.includes(item.test)),
    ...results,
  ];
  await writeFile(
    "ui-audit/adsense/browser-results.json",
    JSON.stringify(latest, null, 2) + "\n",
  );
  console.log(JSON.stringify(results));
} finally {
  server.kill();
}
