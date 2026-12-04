// Read-only local integrity/retrieval boundary, not an AI compliance or grading engine.
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { parseArgs } from "node:util";
import { pathToFileURL } from "node:url";

const TEXT_LIMIT = 128 * 1024;
const EVIDENCE_FILE_LIMIT = 2 * 1024 * 1024;
const ORIGINAL_LIMIT = 8 * 1024 * 1024 * 1024;
const PACKET_LIMIT = 512 * 1024;
const ID = /^[A-Za-z][A-Za-z0-9_-]{0,63}$/;
const DIGEST = /^[a-f0-9]{64}$/;
const usage =
  "Usage: node check-grounding.mjs --record <record.md> --unit <unit-id> --source <original-file> [--source <another-original>]\n";

function requireValue(condition, message) {
  if (!condition) throw new Error(message);
}

function text(value, label) {
  requireValue(
    typeof value === "string" && value.trim().length > 0,
    `${label}: expected nonempty text`
  );
  return value;
}

function list(value, label) {
  requireValue(
    Array.isArray(value) && value.length > 0 && value.length <= 128,
    `${label}: expected 1–128 entries`
  );
  return value;
}

function identifier(value, label) {
  requireValue(
    typeof value === "string" && ID.test(value),
    `${label}: invalid ID`
  );
  return value;
}

function byId(entries, label) {
  const result = new Map();
  for (const entry of list(entries, label)) {
    const id = identifier(entry?.id, label);
    requireValue(!result.has(id), `${label}: duplicate ID ${id}`);
    result.set(id, entry);
  }
  return result;
}

function canonical(file) {
  try {
    return fs.realpathSync(file);
  } catch (error) {
    throw new Error(`cannot read ${file}: ${error.code ?? "unavailable"}`, {
      cause: error,
    });
  }
}

function inside(root, file) {
  const relative = path.relative(root, file);
  return (
    relative !== ".." &&
    !relative.startsWith(`..${path.sep}`) &&
    !path.isAbsolute(relative)
  );
}

function bundlePath(root, file) {
  text(file, "bundle path");
  requireValue(
    !path.isAbsolute(file) && inside(root, path.resolve(root, file)),
    `path outside study bundle: ${file}`
  );
  const resolved = canonical(path.resolve(root, file));
  requireValue(inside(root, resolved), `symlink outside study bundle: ${file}`);
  return resolved;
}

// One bounded descriptor read feeds both digest and returned text. No content is
// returned until all validation succeeds; originals may be streamed hash-only.
function snapshot(file, limit, includeText = true) {
  let fd;
  try {
    fd = fs.openSync(file, fs.constants.O_RDONLY | fs.constants.O_NONBLOCK);
    const before = fs.fstatSync(fd);
    requireValue(before.isFile(), `not a regular file: ${file}`);
    requireValue(before.size <= limit, `file byte limit exceeded: ${file}`);
    const hash = createHash("sha256");
    const chunks = [];
    const buffer = Buffer.alloc(64 * 1024);
    let size = 0;
    for (;;) {
      const count = fs.readSync(fd, buffer, 0, buffer.length, null);
      if (count === 0) break;
      size += count;
      requireValue(size <= limit, `file byte limit exceeded: ${file}`);
      hash.update(buffer.subarray(0, count));
      if (includeText) chunks.push(Buffer.from(buffer.subarray(0, count)));
    }
    const after = fs.fstatSync(fd);
    requireValue(
      size === before.size &&
        after.size === before.size &&
        after.mtimeMs === before.mtimeMs,
      `file changed during read: ${file}`
    );
    const result = { path: file, sha256: hash.digest("hex") };
    if (includeText) {
      let decoded;
      try {
        decoded = new TextDecoder("utf-8", { fatal: true }).decode(
          Buffer.concat(chunks)
        );
      } catch {
        throw new Error(`expected valid UTF-8 text: ${file}`);
      }
      requireValue(
        !decoded.includes("\0"),
        `expected UTF-8 text, not binary data: ${file}`
      );
      requireValue(decoded.trim().length > 0, `empty text file: ${file}`);
      result.text = decoded;
    }
    return result;
  } catch (error) {
    throw new Error(`cannot read ${file}: ${error.message}`, { cause: error });
  } finally {
    if (fd !== undefined) fs.closeSync(fd);
  }
}

function verify(file, expected, limit, includeText = true) {
  requireValue(
    typeof expected === "string" && DIGEST.test(expected),
    `invalid sha256 for ${file}`
  );
  const result = snapshot(file, limit, includeText);
  requireValue(
    result.sha256 === expected,
    `digest mismatch: ${file}; inspect changes before updating grounding.json`
  );
  return result;
}

function section(markdown, name) {
  const heading = new RegExp(`^## ${name}[ \\t]*\\r?$`, "m").exec(markdown);
  const body = heading
    ? markdown.slice(heading.index + heading[0].length).split(/^## /m)[0]
    : undefined;
  requireValue(body?.trim(), `record missing nonempty section: ${name}`);
  return body;
}

function headings(markdown) {
  const result = new Set();
  for (const match of markdown.matchAll(
    /^##\s+([A-Za-z][A-Za-z0-9_-]*)(?:\s|$)/gm
  )) {
    requireValue(
      !result.has(match[1]),
      `duplicate artifact heading ID: ${match[1]}`
    );
    result.add(match[1]);
  }
  return result;
}

/** Load one complete local context snapshot. No writes, execution or network IO. */
export function loadGrounding({ recordPath, unitId, sourcePaths = [] }) {
  text(recordPath, "record path");
  identifier(unitId, "unit");
  const realRecord = canonical(recordPath);
  const root = path.dirname(realRecord);
  const indexPath = bundlePath(root, "grounding.json");
  const indexSnapshot = snapshot(indexPath, TEXT_LIMIT);
  let index;
  try {
    index = JSON.parse(indexSnapshot.text);
  } catch {
    throw new Error("grounding.json: invalid JSON");
  }
  requireValue(
    index?.version === 1,
    "grounding.json: unsupported version; expected 1"
  );
  const units = byId(index.units, "units");
  const unit = units.get(unitId);
  requireValue(unit, `missing unit ${unitId} in grounding.json`);
  const sources = byId(index.sources, "sources");
  const objectives = new Set(
    list(unit.objectives, "objectives").map((id) => identifier(id, "objective"))
  );
  requireValue(
    objectives.size === unit.objectives.length,
    "duplicate objective ID"
  );
  requireValue(
    bundlePath(root, index.record?.path) === realRecord,
    "index record path does not match requested record"
  );
  const record = verify(realRecord, index.record.sha256, TEXT_LIMIT);
  requireValue(
    /^# Study record:/m.test(record.text),
    "missing study-record title/source goal"
  );
  for (const name of [
    "Session",
    "Coverage map",
    "Objectives",
    "Assessment decisions",
    "Grounding check",
    "Resume",
  ]) {
    section(record.text, name);
  }
  const registry = section(record.text, "Grounding artifacts");
  requireValue(
    new RegExp(`(?<![A-Za-z0-9_-])${unitId}(?![A-Za-z0-9_-])`).test(registry),
    `registry missing unit ${unitId}`
  );
  for (const id of objectives) {
    requireValue(
      new RegExp(`(?<![A-Za-z0-9_-])${id}(?![A-Za-z0-9_-])`).test(
        section(record.text, "Objectives")
      ),
      `record objectives missing ${id}`
    );
  }
  const resume = section(record.text, "Resume");
  requireValue(
    /Pending question[^:\n]*:\s*\S/.test(resume),
    "record missing pending question (use none when absent)"
  );
  requireValue(
    /Exact next action:\s*\S/.test(resume),
    "record missing exact next action"
  );

  const occupied = new Set([realRecord, indexPath]);
  const artifacts = {};
  for (const kind of ["cards", "flow", "summary"]) {
    const descriptor = unit[kind];
    const file = bundlePath(root, descriptor?.path);
    requireValue(
      !occupied.has(file),
      "record and teaching artifacts must be distinct files"
    );
    occupied.add(file);
    requireValue(
      registry.includes(descriptor.path),
      `registry missing ${descriptor.path}`
    );
    artifacts[kind] = verify(file, descriptor.sha256, TEXT_LIMIT);
  }
  const allowed = new Set(sourcePaths.map((file) => canonical(file)));
  const originals = new Map();
  const evidence = [];
  for (const entry of byId(unit.evidence, "evidence").values()) {
    const source = sources.get(entry.source);
    requireValue(source, `unknown source ${entry.source}`);
    text(source.path, "original source path");
    requireValue(
      path.isAbsolute(source.path),
      `original source path must be absolute: ${source.path}`
    );
    const originalPath = canonical(source.path);
    requireValue(
      allowed.has(originalPath),
      `source not authorized; pass --source for ${originalPath}`
    );
    requireValue(
      !occupied.has(originalPath),
      "original source and teaching artifacts must be distinct files"
    );
    if (!originals.has(source.id)) {
      originals.set(source.id, {
        id: source.id,
        ...verify(originalPath, source.sha256, ORIGINAL_LIMIT, false),
      });
    }
    let content;
    if (entry.kind === "original") {
      content = verify(originalPath, source.sha256, EVIDENCE_FILE_LIMIT);
    } else {
      requireValue(
        entry.kind === "extract",
        `unsupported evidence kind: ${entry.kind}`
      );
      text(entry.provenance, "extract provenance");
      const file = bundlePath(root, entry.path);
      requireValue(
        !occupied.has(file) && !allowed.has(file),
        "extract must be distinct from source and teaching artifacts"
      );
      content = verify(file, entry.sha256, EVIDENCE_FILE_LIMIT);
    }
    text(entry.locator, "evidence locator");
    const lines = content.text.split(/\r?\n/);
    requireValue(
      Number.isSafeInteger(entry.startLine) &&
        Number.isSafeInteger(entry.endLine) &&
        entry.startLine >= 1 &&
        entry.endLine >= entry.startLine &&
        entry.endLine <= lines.length,
      `invalid evidence line range: ${entry.id}`
    );
    const excerpt = lines.slice(entry.startLine - 1, entry.endLine).join("\n");
    text(excerpt, `empty evidence ${entry.id}`);
    evidence.push({
      id: entry.id,
      source: entry.source,
      originalPath,
      path: content.path,
      sha256: content.sha256,
      kind: entry.kind,
      locator: entry.locator,
      startLine: entry.startLine,
      endLine: entry.endLine,
      provenance:
        entry.kind === "original" ? "Original UTF-8 text" : entry.provenance,
      text: excerpt,
    });
  }
  const known = {
    cards: headings(artifacts.cards.text),
    nodes: headings(artifacts.flow.text),
    sections: headings(artifacts.summary.text),
    evidence: new Set(evidence.map((entry) => entry.id)),
  };
  const linked = new Set();
  for (const link of list(unit.links, "links")) {
    requireValue(
      objectives.has(link.objective),
      `unknown linked objective ${link.objective}`
    );
    linked.add(link.objective);
    for (const field of ["cards", "nodes", "sections", "evidence"]) {
      const ids = list(link[field], `linked ${field}`);
      requireValue(
        new Set(ids).size === ids.length,
        `duplicate linked ${field}`
      );
      for (const id of ids) {
        identifier(id, `linked ${field}`);
        requireValue(known[field].has(id), `missing ${field} ID ${id}`);
      }
    }
  }
  for (const id of objectives)
    requireValue(
      linked.has(id),
      `no complete grounding link for objective ${id}`
    );
  const packet = {
    status: "verified-local-snapshot",
    checkedAt: new Date().toISOString(),
    unit: unitId,
    objectives: [...objectives],
    index: { path: indexPath, sha256: indexSnapshot.sha256 },
    record,
    artifacts,
    originals: [...originals.values()],
    evidence,
    links: unit.links,
    limits: [
      "Local byte integrity, declared ID linkage and retrieved content; not semantic correctness, learner competence or AI compliance.",
      "Declared extraction provenance is not verified; inspect required original visuals/audio separately.",
      "Codepath publication and remote/Library state are not checked by this local checker.",
      "Private instructor context may contain answers: never show this packet before a diagnostic.",
      "A read snapshot, not a file lock or proof of future freshness; re-run after changes.",
    ],
  };
  requireValue(
    Buffer.byteLength(JSON.stringify(packet)) <= PACKET_LIMIT,
    "context packet byte limit exceeded; split the current unit rather than truncate"
  );
  return packet;
}

// Thin process boundary: help, diagnostics and exit status are independently testable.
export function run(args, { stdout, stderr }) {
  try {
    const { values } = parseArgs({
      args,
      options: {
        record: { type: "string" },
        unit: { type: "string" },
        source: { type: "string", multiple: true },
        help: { type: "boolean" },
      },
    });
    if (values.help) {
      stdout(usage);
      return 0;
    }
    requireValue(values.record && values.unit, usage.trim());
    const packet = loadGrounding({
      recordPath: values.record,
      unitId: values.unit,
      sourcePaths: values.source,
    });
    stdout(JSON.stringify(packet) + "\n");
    return 0;
  } catch (error) {
    stderr(`Grounding blocked: ${error.message}\n`);
    return 1;
  }
}

if (
  process.argv[1] &&
  pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url
) {
  process.exitCode = run(process.argv.slice(2), {
    stdout: (value) => process.stdout.write(value),
    stderr: (value) => process.stderr.write(value),
  });
}
