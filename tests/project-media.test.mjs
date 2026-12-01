import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { projectGifPath } from "../dist/media-path.mjs";
import {
  readProjectGif,
  inspectGif,
  gifLimits,
} from "../dist/project-media.mjs";
import { startProjectService } from "../dist/service.mjs";
import { dispatchWebviewRequest } from "../dist/vscode/bridge.mjs";
import { animatedGif } from "./fixtures/project-gif.mjs";

function fixture(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "cp-media-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  fs.mkdirSync(path.join(root, "assets"));
  fs.writeFileSync(path.join(root, "assets/demo.gif"), animatedGif());
  return root;
}

test("GIF references are project-relative paths, never URLs or traversal", () => {
  assert.equal(projectGifPath("/assets/demo.gif"), "assets/demo.gif");
  assert.equal(
    projectGifPath("./assets/demo%20name.gif"),
    "assets/demo name.gif"
  );
  for (const input of [
    "",
    null,
    [],
    "../x.gif",
    "assets/../x.gif",
    "/.codepaths/x.gif",
    "https://example.test/x.gif",
    "//example.test/x.gif",
    "file:///tmp/x.gif",
    "data:image/gif;base64,xx",
    "command:thing.gif",
    "a\\x.gif",
    "a//x.gif",
    "/%2e%2e/x.gif",
    "%2f%2fhost/x.gif",
    "a%00.gif",
    "a%0a.gif",
    "a.gif?x",
    "a.gif#x",
    "a.svg",
    "a.png",
    "a.gif ",
    "a%zz.gif",
  ]) {
    assert.throws(() => projectGifPath(input), /local GIF/);
  }
});

test("GIF framing checks reject malformed images and oversized decoded animations", () => {
  assert.deepEqual(inspectGif(animatedGif()), {
    width: 1,
    height: 1,
    frames: 2,
  });
  const valid = animatedGif();
  for (let size = 0; size < valid.length; size++)
    assert.throws(() => inspectGif(valid.subarray(0, size)));
  assert.throws(() => inspectGif(Buffer.from('<svg onload="x"/>')));
  assert.throws(() =>
    inspectGif(Buffer.concat([valid, Buffer.from("trailing data")]))
  );
  assert.throws(() => inspectGif(animatedGif({ width: 65535, height: 65535 })));
  assert.throws(() =>
    inspectGif(animatedGif({ frames: gifLimits.frames + 1 }))
  );
  assert.throws(() =>
    inspectGif(animatedGif({ width: 1024, height: 1024, frames: 65 }))
  );
  const invalidRect = Buffer.from(valid);
  const descriptor = invalidRect.indexOf(0x2c);
  invalidRect.writeUInt16LE(2, descriptor + 5);
  assert.throws(() => inspectGif(invalidRect));
});

test("media reads preserve bytes and reject hidden, ignored, aliased and nonregular files", (t) => {
  const root = fixture(t);
  const result = readProjectGif(root, { file: "/assets/demo.gif" });
  assert.equal(result.base64, animatedGif().toString("base64"));
  assert.equal(result.frames, 2);
  fs.mkdirSync(path.join(root, ".private"));
  fs.writeFileSync(path.join(root, ".private/hidden.gif"), animatedGif());
  fs.mkdirSync(path.join(root, "node_modules"));
  fs.writeFileSync(path.join(root, "node_modules/demo.gif"), animatedGif());
  fs.writeFileSync(path.join(root, "assets/fake.gif"), "<svg/>");
  fs.writeFileSync(
    path.join(root, "assets/large.gif"),
    Buffer.alloc(gifLimits.bytes + 1)
  );
  fs.mkdirSync(path.join(root, "assets/directory.gif"));
  for (const file of [
    ".private/hidden.gif",
    "node_modules/demo.gif",
    "assets/fake.gif",
    "assets/large.gif",
    "assets/directory.gif",
    "ASSETS/demo.gif",
    "assets/missing.gif",
  ])
    assert.throws(() => readProjectGif(root, { file }), /GIF unavailable/);
  fs.writeFileSync(path.join(root, ".codepaths-ignore"), "assets\n");
  assert.throws(() => readProjectGif(root, { file: "assets/demo.gif" }));
  fs.writeFileSync(path.join(root, ".codepaths-ignore"), "");
  assert.equal(
    readProjectGif(root, { file: "assets/demo.gif" }).frames,
    2,
    "exclusions are checked freshly, not cached forever"
  );
  for (const input of [null, [], {}, { file: "assets/demo.gif", root: "/tmp" }])
    assert.throws(() => readProjectGif(root, input));
});

test("neither a file nor a directory symlink can expose outside or excluded GIFs", (t) => {
  const root = fixture(t);
  const outside = fs.mkdtempSync(path.join(os.tmpdir(), "cp-media-outside-"));
  t.after(() => fs.rmSync(outside, { recursive: true, force: true }));
  fs.writeFileSync(path.join(outside, "secret.gif"), animatedGif());
  fs.symlinkSync(
    path.join(outside, "secret.gif"),
    path.join(root, "assets/link.gif")
  );
  fs.symlinkSync(outside, path.join(root, "alias"));
  fs.symlinkSync(
    path.join(root, "assets/demo.gif"),
    path.join(root, "assets/inside.gif")
  );
  for (const file of [
    "assets/link.gif",
    "alias/secret.gif",
    "assets/inside.gif",
  ])
    assert.throws(() => readProjectGif(root, { file }), /GIF unavailable/);
});

test("HTTP and native bridge share bounded media admission without workspace writes", async (t) => {
  const root = fixture(t);
  fs.writeFileSync(path.join(root, "source.ts"), "export const x = 1;\n");
  const service = await startProjectService(root, {
    assetsRoot: path.resolve("dist"),
  });
  t.after(() => service.close());
  await service.call("save_walkthrough", {
    title: "Keep",
    steps: [
      {
        id: "x",
        title: "X",
        source: { file: "source.ts", startLine: 1, endLine: 1 },
      },
    ],
  });
  const store = path.join(root, ".codepaths/workspace.json");
  const before = fs.readFileSync(store);
  assert.equal(
    (await service.request("/api/project-gif", { file: "/assets/demo.gif" }))
      .frames,
    2
  );
  assert.equal(
    (
      await dispatchWebviewRequest(service, "/api/project-gif", {
        file: "assets/demo.gif",
      })
    ).frames,
    2
  );
  await assert.rejects(
    service.request("/api/project-gif", { file: "../outside.gif" })
  );
  await assert.rejects(
    dispatchWebviewRequest(service, "/api/project-gif", {
      file: "https://example.test/demo.gif",
    })
  );
  await assert.rejects(
    dispatchWebviewRequest(service, "/api/project-gif", {
      file: "assets/demo.gif",
      root: "/tmp",
    })
  );
  assert.equal(
    (
      await fetch(service.url + "/api/project-gif", {
        method: "POST",
        body: JSON.stringify({ file: "assets/demo.gif" }),
      })
    ).status,
    401
  );
  assert.equal(
    (await fetch(service.url + "/assets/demo.gif")).status,
    404,
    "no unauthenticated static-file route"
  );
  assert.deepEqual(fs.readFileSync(store), before);
});
