import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import assert from "node:assert/strict";
import { chromium } from "playwright-core";
import { startProjectService } from "../dist/service.mjs";
import { animatedGif } from "../tests/fixtures/project-gif.mjs";
import { verifyProjectGifs } from "./project-gif-check.mjs";

const root = fs.mkdtempSync(path.join(os.tmpdir(), "cp-gif-ui-"));
fs.writeFileSync(
  path.join(root, "authoring.ts"),
  "export function calculate() { return 1; }\n"
);
let service, browser;
try {
  service = await startProjectService(root, {
    assetsRoot: path.resolve("dist"),
  });
  const original = await service.call("save_walkthrough", {
    title: "Original",
    steps: [
      {
        id: "calculate",
        title: "Calculate",
        source: { file: "authoring.ts", symbol: "calculate" },
      },
    ],
  });
  browser = await chromium.launch({
    channel: process.env.CHROME_CHANNEL ?? "chrome",
    headless: true,
  });
  const page = await browser.newPage({
    viewport: { width: 1300, height: 1000 },
  });
  const errors = [],
    remote = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("request", (request) => {
    if (request.url().startsWith("https://invalid.example"))
      remote.push(request.url());
  });
  await page.goto(service.url);
  await page.locator(`#paths [data-path="${original.id}"]`).waitFor();
  await verifyProjectGifs(page, (name, args) => service.call(name, args), root);
  fs.writeFileSync(path.join(root, "media/held.gif"), animatedGif());
  const step = {
    id: "calculate",
    title: "Calculate",
    source: { file: "authoring.ts", symbol: "calculate" },
  };
  const a = await service.call("save_walkthrough", {
    title: "Held A",
    overview: "![Held A](/media/held.gif)",
    steps: [step],
  });
  const b = await service.call("save_walkthrough", {
    title: "Current B",
    overview: "![Current B](/media/demo.gif)",
    steps: [step],
  });
  let release, started;
  const hold = new Promise((resolve) => {
    release = resolve;
  });
  const pending = new Promise((resolve) => {
    started = resolve;
  });
  await page.route("**/api/project-gif", async (route) => {
    if (route.request().postDataJSON()?.file === "/media/held.gif") {
      started();
      await hold;
    }
    await route.continue();
  });
  await page.locator(`#paths [data-path="${a.id}"]`).click();
  await pending;
  await page.locator(`#paths [data-path="${b.id}"]`).click();
  await page.locator('#walkthrough-overview img[alt="Current B"]').waitFor();
  const response = page.waitForResponse(
    (r) =>
      r.url().endsWith("/api/project-gif") &&
      r.request().postDataJSON()?.file === "/media/held.gif"
  );
  release();
  await response;
  await page.waitForTimeout(150);
  assert.deepEqual(
    await page
      .locator("#walkthrough-overview img")
      .evaluateAll((images) => images.map((image) => image.alt)),
    ["Current B"],
    "a retired image reply must not populate the next walkthrough"
  );
  assert.deepEqual(remote, [], "no remote Markdown image or raw HTML request");
  assert.deepEqual(errors, []);
  console.log(
    "PASS held image response cannot cross navigation; forbidden image URLs cause no external requests."
  );
} finally {
  await browser?.close();
  await service?.close();
  fs.rmSync(root, { recursive: true, force: true });
}
