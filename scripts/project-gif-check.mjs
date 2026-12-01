import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { animatedGif } from "../tests/fixtures/project-gif.mjs";

// Shared real browser/native-webview check, using only an owning disposable root.
export async function verifyProjectGifs(page, call, root) {
  const original = await page
    .locator("#paths button.selected")
    .getAttribute("data-path");
  fs.mkdirSync(path.join(root, "media"), { recursive: true });
  for (const file of ["demo.gif", "demo name.gif"])
    fs.writeFileSync(path.join(root, "media", file), animatedGif());
  fs.writeFileSync(
    path.join(root, "media/fake.gif"),
    '<svg onload="alert(1)"/>'
  );
  const overview = [
    "# A movement demonstration",
    "![First movement](/media/demo.gif)",
    "![Second movement](./media/demo%20name.gif)",
    "![Not an image](media/fake.gif)",
    "![Missing](media/missing.gif)",
    "![Remote](https://invalid.example/overview.gif)",
    "![Data](data:image/gif;base64,R0lGODlhAQABAIAA)",
    "![File](file:///tmp/secret.gif)",
    "![Private](.codepaths/private.gif)",
    "![Escape](../outside.gif)",
    "![SVG](media/demo.svg)",
    '<img src="https://invalid.example/raw.gif" onerror="alert(1)">',
  ].join("\n\n");
  const walk = await call("save_walkthrough", {
    title: "Local GIF Overview fixture",
    overview,
    steps: [
      {
        id: "media",
        title: "Media",
        source: { file: "authoring.ts", symbol: "calculate" },
      },
    ],
  });
  try {
    const before = await call("get_walkthrough", { id: walk.id });
    const button = page.locator(`#paths [data-path="${walk.id}"]`);
    if (await button.isVisible()) await button.click();
    else {
      await call("focus_step", { walkthroughId: walk.id, stepId: "media" });
      await page
        .locator('[data-step="media"].active')
        .waitFor({ state: "visible" });
      await page.locator("#overview-page").click();
    }
    const document = page.locator("#walkthrough-overview .markdown-body");
    await document.locator("img.project-gif").first().waitFor();
    await page.waitForFunction(() => {
      const images = Array.from(
        document.querySelectorAll("#walkthrough-overview img")
      );
      return (
        images.length === 2 &&
        images.every((image) => image.complete && image.naturalWidth === 1)
      );
    });
    assert.equal(await document.locator("img").count(), 2);
    await document
      .getByText("Not an image — GIF unavailable.", { exact: false })
      .waitFor();
    await document
      .getByText("Missing — GIF unavailable.", { exact: false })
      .waitFor();
    for (const src of await document
      .locator("img")
      .evaluateAll((images) => images.map((image) => image.src)))
      assert.match(src, /^data:image\/gif;base64,/);
    assert.equal(
      await document.locator("script, svg, iframe, object").count(),
      0
    );
    assert.equal(await page.evaluate(() => globalThis.__mediaPwn), undefined);
    if (
      await page.evaluate(() => globalThis.CODEPATH_CONFIG?.host === "vscode")
    ) {
      const csp = await page
        .locator('meta[http-equiv="Content-Security-Policy"]')
        .getAttribute("content");
      assert.match(csp, /img-src data:;/);
      assert.match(csp, /connect-src 'none'/);
      assert.equal(
        await page.evaluate(() => globalThis.CODEPATH_TOKEN),
        undefined
      );
    }
    // Screenshots sample the displayed image, not just GIF file metadata.
    const image = document.locator("img").first();
    await image.evaluate((element) => {
      element.style.width = "80px";
      element.style.height = "80px";
    });
    const frames = new Set();
    for (let i = 0; i < 8; i++) {
      frames.add(
        (await image.screenshot({ animations: "allow" })).toString("base64")
      );
      await new Promise((resolve) => setTimeout(resolve, 70));
    }
    assert.ok(
      frames.size > 1,
      "the real Overview image must animate, not show a frozen first frame"
    );
    await page
      .locator("#walkthrough-overview")
      .getByRole("button", { name: "Edit overview", exact: true })
      .click();
    assert.equal(await page.locator("#overview-text").inputValue(), overview);
    await page
      .locator("#walkthrough-overview")
      .getByRole("button", { name: "Discard draft", exact: true })
      .click();
    await page.locator("#cards-page").click();
    assert.equal(
      await page.locator("#walkthrough-overview img").count(),
      0,
      "hidden Overviews must not retain or request GIF components"
    );
    await page.locator("#overview-page").click();
    await page.locator("#walkthrough-overview img").first().waitFor();
    assert.deepEqual(
      await call("get_walkthrough", { id: walk.id }),
      before,
      "media display and raw editing preview must not change authored data or revisions"
    );
    console.log(
      "PASS Overview GIFs load and animate; unsafe sources stay inert; raw text and native CSP stay intact."
    );
  } finally {
    const current = await call("get_walkthrough", { id: walk.id });
    await call("delete_walkthrough", {
      id: walk.id,
      expectedRevision: current.revision,
    });
    if (original) {
      const button = page.locator(`#paths [data-path="${original}"]`);
      if (await button.isVisible()) await button.click();
      else {
        const previous = await call("get_walkthrough", { id: original });
        await call("focus_step", {
          walkthroughId: original,
          stepId: previous.steps[0].id,
        });
        await page
          .locator(`[data-step="${previous.steps[0].id}"].active`)
          .waitFor({ state: "visible" });
      }
    }
  }
}
