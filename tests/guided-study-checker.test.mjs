import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createHash } from "node:crypto";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import {
  loadGrounding,
  run,
} from "../skills/guided-study/scripts/check-grounding.mjs";

const checker = fileURLToPath(
  new URL("../skills/guided-study/scripts/check-grounding.mjs", import.meta.url)
);
const hash = (text) => createHash("sha256").update(text).digest("hex");

function fixture(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "study-grounding-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const recordPath = path.join(root, "record.md");
  const sourcePath = path.join(root, "original.md");
  const sourceText =
    "# Original source\n[M1] Normalize units first.\n[M2] Distinct endpoints are required.\n";
  const recordText = `# Study record: Original — apply the method
## Session
Source: original.md
## Coverage map
U1 / O1: queued, inspected
## Objectives
O1: unassessed
## Assessment decisions
No learner response yet.
## Grounding artifacts
U1 / O1: units/U1/cards.md; units/U1/flow.md; units/U1/summary.md
## Grounding check
Pending source retrieval.
## Resume
- Pending question: How would you begin?
- Exact next action: Wait for the learner's actual answer.
`;
  const write = (file, content) => {
    const target = path.join(root, file);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, content);
    return { path: file, sha256: hash(content) };
  };
  fs.writeFileSync(sourcePath, sourceText);
  const index = {
    version: 1,
    record: write("record.md", recordText),
    sources: [{ id: "SRC1", path: sourcePath, sha256: hash(sourceText) }],
    units: [
      {
        id: "U1",
        objectives: ["O1"],
        cards: write(
          "units/U1/cards.md",
          "# Teaching cards\n## C1 Begin the method\nO1 / [M1]: Normalize units first.\n"
        ),
        flow: write(
          "units/U1/flow.md",
          "# Flow\n## N1 Prepare coordinates\nC1 / O1 / [M1]: Normalize units before calculating.\n"
        ),
        summary: write(
          "units/U1/summary.md",
          "# Summary\n## S1 Setup\nC1 / N1 / O1 / [M1]: Normalize units first.\n"
        ),
        evidence: [
          {
            id: "E1",
            source: "SRC1",
            kind: "original",
            locator: "[M1]",
            startLine: 2,
            endLine: 2,
          },
        ],
        links: [
          {
            objective: "O1",
            cards: ["C1"],
            nodes: ["N1"],
            sections: ["S1"],
            evidence: ["E1"],
          },
        ],
      },
    ],
  };
  const saveIndex = () =>
    fs.writeFileSync(path.join(root, "grounding.json"), JSON.stringify(index));
  saveIndex();
  const load = () =>
    loadGrounding({ recordPath, unitId: "U1", sourcePaths: [sourcePath] });
  return {
    root,
    index,
    recordPath,
    sourcePath,
    sourceText,
    recordText,
    saveIndex,
    load,
    write,
  };
}

test("checker returns actual saved history, all teaching artifacts and exact original evidence", (t) => {
  const f = fixture(t);
  const before = fs.readdirSync(f.root);
  const packet = f.load();
  assert.equal(packet.status, "verified-local-snapshot");
  assert.equal(packet.record.text, f.recordText);
  assert.match(packet.artifacts.cards.text, /Normalize units first/);
  assert.match(packet.artifacts.flow.text, /before calculating/);
  assert.match(packet.artifacts.summary.text, /## S1 Setup/);
  assert.equal(packet.evidence[0].text, "[M1] Normalize units first.");
  assert.equal(packet.evidence[0].locator, "[M1]");
  assert.deepEqual(packet.links, f.index.units[0].links);
  assert.match(packet.limits.join(" "), /not.*semantic correctness/);
  assert.deepEqual(
    fs.readdirSync(f.root),
    before,
    "checker must not write receipts or history"
  );
});

for (const kind of ["cards", "flow", "summary"]) {
  test(`missing ${kind} fails closed without returning a partial context`, (t) => {
    const f = fixture(t);
    fs.unlinkSync(path.join(f.root, f.index.units[0][kind].path));
    assert.throws(f.load, /cannot read|ENOENT/);
  });
  test(`changed ${kind} rejects the old registered revision`, (t) => {
    const f = fixture(t);
    fs.appendFileSync(
      path.join(f.root, f.index.units[0][kind].path),
      "Changed\n"
    );
    assert.throws(f.load, /digest mismatch/);
  });
}

test("changed source or history cannot reuse a previous successful snapshot", (t) => {
  const f = fixture(t);
  f.load();
  fs.appendFileSync(f.sourcePath, "A consequential correction.\n");
  assert.throws(f.load, /digest mismatch/);
  fs.writeFileSync(f.sourcePath, f.sourceText);
  fs.appendFileSync(f.recordPath, "New learner response.\n");
  assert.throws(f.load, /digest mismatch/);
});

test("schema and structural linkage failures are actionable", (t) => {
  const cases = [
    {
      name: "unsupported version",
      change: (x) => {
        x.version = 2;
      },
      error: /version/,
    },
    {
      name: "unknown unit",
      change: (x) => {
        x.units[0].id = "U2";
      },
      error: /unit U1/,
    },
    {
      name: "missing objective coverage",
      change: (x) => {
        x.units[0].objectives.push("O2");
      },
      error: /O2/,
    },
    {
      name: "unknown card",
      change: (x) => {
        x.units[0].links[0].cards = ["C99"];
      },
      error: /C99/,
    },
    {
      name: "unknown node",
      change: (x) => {
        x.units[0].links[0].nodes = ["N99"];
      },
      error: /N99/,
    },
    {
      name: "unknown summary section",
      change: (x) => {
        x.units[0].links[0].sections = ["S99"];
      },
      error: /S99/,
    },
    {
      name: "unknown evidence",
      change: (x) => {
        x.units[0].links[0].evidence = ["E99"];
      },
      error: /E99/,
    },
    {
      name: "duplicate evidence",
      change: (x) => {
        x.units[0].evidence.push(x.units[0].evidence[0]);
      },
      error: /duplicate/,
    },
    {
      name: "invalid range",
      change: (x) => {
        x.units[0].evidence[0].endLine = 999;
      },
      error: /range/,
    },
    {
      name: "fractional range",
      change: (x) => {
        x.units[0].evidence[0].startLine = 1.5;
      },
      error: /range/,
    },
    {
      name: "reversed range",
      change: (x) => {
        x.units[0].evidence[0].startLine = 3;
      },
      error: /range/,
    },
    {
      name: "no source",
      change: (x) => {
        x.units[0].evidence[0].source = "MISSING";
      },
      error: /MISSING/,
    },
    {
      name: "unsupported evidence",
      change: (x) => {
        x.units[0].evidence[0].kind = "watched";
      },
      error: /kind/,
    },
  ];
  for (const entry of cases) {
    const copy = structuredClone(fixture(t).index);
    entry.change(copy);
    const f = fixture(t);
    // Keep this fixture's real paths while applying the structural mutation.
    copy.sources = f.index.sources;
    fs.writeFileSync(path.join(f.root, "grounding.json"), JSON.stringify(copy));
    assert.throws(f.load, entry.error, entry.name);
  }
});

test("source access is explicitly authorized and bundle paths cannot escape via symlinks", (t) => {
  const f = fixture(t);
  assert.throws(
    () =>
      loadGrounding({
        recordPath: f.recordPath,
        unitId: "U1",
        sourcePaths: [],
      }),
    /not authorized/
  );
  f.index.units[0].cards.path = "../outside.md";
  f.saveIndex();
  assert.throws(f.load, /outside.*bundle/);
  f.index.units[0].cards.path = "alias.md";
  fs.symlinkSync(f.sourcePath, path.join(f.root, "alias.md"));
  f.index.units[0].cards.sha256 = hash(f.sourceText);
  f.index.record = f.write(
    "record.md",
    f.recordText.replace("units/U1/cards.md", "alias.md")
  );
  f.saveIndex();
  assert.throws(f.load, /distinct|source.*artifact/);
  const outside = fixture(t);
  fs.symlinkSync(outside.recordPath, path.join(f.root, "escape.md"));
  f.index.units[0].cards.path = "escape.md";
  f.saveIndex();
  assert.throws(f.load, /symlink outside study bundle/);
});

test("artifacts must remain distinct and registered in the private record", (t) => {
  const f = fixture(t);
  f.index.units[0].flow = f.index.units[0].cards;
  f.saveIndex();
  assert.throws(f.load, /distinct/);
  f.index.units[0].flow = f.write("other-flow.md", "## N1 Flow\n");
  f.saveIndex();
  assert.throws(f.load, /registry.*other-flow/);
});

test("extracted evidence verifies the original fingerprint but labels provenance limits", (t) => {
  const f = fixture(t);
  const excerpt = f.write(
    "evidence/transcript.txt",
    "00:02 A transcript is not verified audio.\n"
  );
  f.index.units[0].evidence[0] = {
    id: "E1",
    source: "SRC1",
    kind: "extract",
    ...excerpt,
    locator: "00:02–00:05",
    startLine: 1,
    endLine: 1,
    provenance:
      "Machine transcript, not audio-verified; visuals not inspected.",
  };
  f.saveIndex();
  const packet = f.load();
  assert.equal(
    packet.evidence[0].provenance,
    f.index.units[0].evidence[0].provenance
  );
  assert.match(packet.limits.join(" "), /extraction.*not verified/);
  fs.appendFileSync(path.join(f.root, excerpt.path), "Changed\n");
  assert.throws(f.load, /digest mismatch/);
});

test("empty, binary, oversized and malformed inputs fail rather than truncate", (t) => {
  for (const content of ["", "\u0000binary", "x".repeat(128 * 1024 + 1)]) {
    const f = fixture(t);
    f.index.units[0].cards = f.write("units/U1/cards.md", content);
    f.saveIndex();
    assert.throws(f.load, /empty|UTF-8|limit/);
  }
  const f = fixture(t);
  fs.writeFileSync(path.join(f.root, "grounding.json"), "not JSON");
  assert.throws(f.load, /JSON/);
});

test("CLI help and errors do not return success or leak answer-bearing partial output", (t) => {
  const f = fixture(t);
  let stdout = "";
  let stderr = "";
  const io = {
    stdout: (text) => {
      stdout += text;
    },
    stderr: (text) => {
      stderr += text;
    },
  };
  assert.equal(run(["--help"], io), 0);
  assert.match(stdout, /Usage:/);
  stdout = "";
  assert.equal(run(["--record", f.recordPath, "--unit", "U1"], io), 1);
  assert.equal(stdout, "");
  assert.match(stderr, /not authorized/);
  assert.equal(run(["--bogus"], io), 1);
  assert.equal(
    run(["--help"], {
      stdout: () => {
        throw new Error("write failed");
      },
      stderr: io.stderr,
    }),
    1
  );
});

test("queued units do not need invented artifacts and record identity cannot be redirected", (t) => {
  const f = fixture(t);
  f.index.units.push({ id: "U2", status: "queued" });
  f.saveIndex();
  assert.equal(f.load().unit, "U1");
  f.index.record = f.write("other-record.md", f.recordText);
  f.saveIndex();
  assert.throws(f.load, /record path does not match/);
});

test("missing history fields, duplicate headings and empty provenance cannot pass", (t) => {
  const f = fixture(t);
  f.index.record = f.write(
    "record.md",
    f.recordText.replace("## Assessment decisions", "## Not assessment")
  );
  f.saveIndex();
  assert.throws(f.load, /Assessment decisions/);
  f.index.record = f.write(
    "record.md",
    f.recordText.replace("- Pending question: How would you begin?", "")
  );
  f.saveIndex();
  assert.throws(f.load, /pending question/);
  f.index.record = f.write("record.md", f.recordText);
  f.index.units[0].cards = f.write(
    "units/U1/cards.md",
    "## C1 First\n## C1 Duplicate\n"
  );
  f.saveIndex();
  assert.throws(f.load, /duplicate artifact heading ID/);
  f.index.units[0].cards = f.write("units/U1/cards.md", "## C1 First\n");
  f.index.units[0].evidence[0].kind = "extract";
  f.saveIndex();
  assert.throws(f.load, /extract provenance/);
});

test("oversized complete context fails instead of returning truncated source evidence", (t) => {
  const f = fixture(t);
  for (const [kind, id] of [
    ["cards", "C1"],
    ["flow", "N1"],
    ["summary", "S1"],
  ]) {
    f.index.units[0][kind] = f.write(
      `units/U1/${kind}.md`,
      `## ${id} Section\n` + "x".repeat(125 * 1024)
    );
  }
  const sourceText = "x".repeat(200 * 1024);
  fs.writeFileSync(f.sourcePath, sourceText);
  f.index.sources[0].sha256 = hash(sourceText);
  f.index.units[0].evidence[0].startLine = 1;
  f.index.units[0].evidence[0].endLine = 1;
  f.saveIndex();
  assert.throws(f.load, /context packet byte limit/);
});

test("real CLI emits parseable complete context and exits nonzero after evidence loss", (t) => {
  const f = fixture(t);
  const args = [
    checker,
    "--record",
    f.recordPath,
    "--unit",
    "U1",
    "--source",
    f.sourcePath,
  ];
  const ok = spawnSync(process.execPath, args, { encoding: "utf8" });
  assert.equal(ok.status, 0, ok.stderr);
  assert.equal(JSON.parse(ok.stdout).record.text, f.recordText);
  fs.unlinkSync(f.sourcePath);
  const failed = spawnSync(process.execPath, args, { encoding: "utf8" });
  assert.equal(failed.status, 1);
  assert.equal(failed.stdout, "");
  assert.match(failed.stderr, /cannot read|ENOENT/);
});
