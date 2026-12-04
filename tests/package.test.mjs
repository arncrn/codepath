import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { listFiles, PackageManager } from "@vscode/vsce";

test("VSIX allowlist includes runtime assets, never demo caches or source metadata", async (t) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "codepath-release-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  fs.copyFileSync(
    new URL("../.vscodeignore", import.meta.url),
    path.join(root, ".vscodeignore")
  );
  fs.copyFileSync(
    new URL("../package.json", import.meta.url),
    path.join(root, "package.json")
  );
  const release = [
    "extension.cjs",
    "ui.html",
    "ui.js",
    "style.css",
    "vscode.css",
    "agent.mjs",
    "client.mjs",
    "tools.mjs",
    "types.mjs",
  ];
  const teachingAssets = [
    "skills/README.md",
    "skills/source-to-lesson/SKILL.md",
    "skills/source-to-lesson/references/rubric.md",
    "skills/source-to-lesson/references/study-loop.md",
    "skills/source-to-lesson/references/spaced-review.md",
    "skills/source-to-lesson/references/codepath-publishing.md",
    "skills/source-to-lesson/references/acceptance-cases.md",
    "skills/source-to-lesson/examples/README.md",
    "skills/source-to-lesson/examples/levels-overview.md",
    "skills/source-to-lesson/examples/learning-steps.txt",
    "skills/source-to-lesson/examples/learning-cards.json",
    "skills/source-to-lesson/examples/learning-flow.json",
    "skills/source-to-lesson/templates/unit.md",
    "skills/guided-study/SKILL.md",
    "skills/guided-study/references/assessment.md",
    "skills/guided-study/references/cards.md",
    "skills/guided-study/references/checker.md",
    "skills/guided-study/scripts/check-grounding.mjs",
    "skills/guided-study/references/evidence.md",
    "skills/guided-study/references/grounding.md",
    "skills/guided-study/references/progress.md",
    "skills/guided-study/references/sources.md",
    "skills/guided-study/references/video.md",
    "skills/guided-study/agents/openai.yaml",
    "skills/guided-study/assets/icon.svg",
  ];
  const unwanted = [
    "dist/.cache/checkout-go",
    "dist/.cache/demo.js",
    "dist/.cache/ui.js",
    ".codepaths/workspace.json",
    "ui.tsx",
    "workspace.mts",
    "skills/codepath/private.json",
    "skills/source-to-lesson/private.json",
    "skills/source-to-lesson/examples/learner-answers.md",
    "skills/source-to-lesson/references/connection.json",
    "skills/guided-study/session.md",
    "skills/guided-study/grounding.json",
    "skills/guided-study/scripts/private-trial.json",
    "skills/guided-study/units/private/cards.md",
    "skills/guided-study/units/private/flow.md",
    "skills/guided-study/units/private/summary.md",
    "skills/guided-study/assets/private.json",
    "skills/guided-study/cache/audio.wav",
    "skills/guided-study/references/transcript.json",
    "prompts/unrelated.md",
  ];
  for (const file of [
    ...release.map((file) => "dist/" + file),
    ...teachingAssets,
    ...unwanted,
    "skills/codepath/SKILL.md",
    "prompts/codepath.md",
    "README.md",
    "LICENSE",
  ]) {
    const target = path.join(root, file);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, "fixture\n");
  }
  // Exercise VSCE's real pattern handling: a later ignore cannot override an
  // earlier !dist/** allowlist, unlike ordered .gitignore semantics.
  const files = await listFiles({
    cwd: root,
    packageManager: PackageManager.None,
  });
  for (const file of release) assert.ok(files.includes("dist/" + file), file);
  assert.ok(files.includes("skills/codepath/SKILL.md"));
  assert.ok(files.includes("prompts/codepath.md"));
  for (const file of teachingAssets) assert.ok(files.includes(file), file);
  for (const file of unwanted)
    assert.ok(!files.includes(file), file + " must not ship");
});
