// Package and real source-binding checks, not a test of tutor effectiveness,
// semantic grading, learner behavior or delayed retention.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { marked } from "marked";
import { startProjectService } from "../dist/service.mjs";
import { tools } from "../dist/tools.mjs";

const skillsRoot = fileURLToPath(new URL("../skills/", import.meta.url));
const root = path.join(skillsRoot, "source-to-lesson");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
const skill = read("SKILL.md");
const cards = JSON.parse(read("examples/learning-cards.json"));
const graph = JSON.parse(read("examples/learning-flow.json"));
function files(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const file = path.join(dir, entry.name);
    return entry.isDirectory() ? files(file) : [file];
  });
}
const packageFiles = [
  ...files(root),
  ...files(path.join(skillsRoot, "guided-study")),
];

test("teaching skills have portable discoverable metadata and explicit responsibilities", () => {
  assert.match(
    skill,
    /^---\nname: source-to-lesson\ndescription: .+\ncompatibility: .+\n---\n/
  );
  assert.match(skill, /guided-study.*owns live tutoring/);
  assert.match(
    skill,
    /Do not maintain a second tutoring or scheduling protocol/
  );
  const companion = fs.readFileSync(
    path.join(skillsRoot, "guided-study/SKILL.md"),
    "utf8"
  );
  assert.match(companion, /^---\nname: guided-study\ndescription: .+\n---\n/);
  assert.match(
    companion,
    /one substantive question at a time, then end the turn and wait/
  );
  assert.match(companion, /required parallel deliverables/);
});

test("all bundled Markdown references resolve within the portable skills tree", () => {
  for (const file of packageFiles.filter((file) => file.endsWith(".md"))) {
    const content = fs.readFileSync(file, "utf8");
    marked.walkTokens(marked.lexer(content), (token) => {
      if (token.type !== "link" && token.type !== "image") return;
      const href = token.href;
      if (/^(?:https?:|mailto:|#)/.test(href)) return;
      const target = path.resolve(path.dirname(file), href.split("#")[0]);
      assert.ok(
        target.startsWith(skillsRoot),
        `${file}: nonportable link ${href}`
      );
      assert.ok(fs.existsSync(target), `${file}: missing ${href}`);
    });
  }
});

test("teaching assets contain no machine-local footage paths or saved-guide identities", () => {
  for (const file of packageFiles) {
    const content = fs.readFileSync(file, "utf8");
    assert.doesNotMatch(
      content,
      /\/Users\/|file:\/\/\/|[a-f\d]{8}-[a-f\d]{4}-[a-f\d]{4}-[a-f\d]{4}-[a-f\d]{12}/i,
      file
    );
  }
});

test("diagnostic scope, incremental exports and scheduling boundaries are explicit", () => {
  assert.match(skill, /Try its test without reading the section here first/);
  assert.match(skill, /Skip this explanation for now/);
  assert.match(skill, /Stop and wait for the learner's actual response/);
  assert.match(skill, /corrected now.*not demonstrated delayed retention/);
  assert.match(
    skill,
    /do not maintain due dates, review queues, intervals or reminders/
  );
  const handoff = read("references/study-loop.md");
  assert.match(
    handoff,
    /five-substantive-response delivery safeguard is not a question limit/
  );
  assert.match(
    handoff,
    /whole requested scope separately from today's portion/
  );
  assert.match(handoff, /Anki card asks for retrieval with a checkable answer/);
  const cardsReference = fs.readFileSync(
    path.join(skillsRoot, "guided-study/references/cards.md"),
    "utf8"
  );
  assert.match(cardsReference, /exactly two nonempty fields/);
  assert.match(
    cardsReference,
    /Keep due dates, intervals, review queues, reminders, and Anki scheduling controls outside this skill/
  );
});

test("approved examples preserve the post-study sequence without masquerading as the new pretest protocol", () => {
  const text = read("examples/learning-steps.txt");
  for (const card of cards) assert.ok(text.includes(card.instructions));
  assert.equal(graph.nodes.length, cards.length);
  assert.equal(
    graph.nodes.filter((node) => node.kind === "decision").length,
    1
  );
  assert.deepEqual(
    graph.edges
      .filter((edge) => edge.kind === "loop")
      .map((edge) => [edge.from, edge.to]),
    [["repair", "recall"]]
  );
  assert.match(graph.scope, /not the complete diagnostic-first protocol/);
  assert.match(graph.scope, /Unbound reference, not a Codepath save payload/);
  assert.match(
    read("examples/README.md"),
    /diagnostic.*before.*needed reading/
  );
  assert.match(
    read("examples/levels-overview.md"),
    /For illustration, not as Buffer's actual results/
  );
  assert.match(
    read("examples/levels-overview.md"),
    /proposed application.*not a procedure supplied by Levels/
  );
});

test("the publishing adapter names real authoring tools and distinguishes human Flow from storage execution", () => {
  const adapter = read("references/codepath-publishing.md");
  const names = new Set(tools.map((tool) => tool.name));
  for (const name of [
    "project_overview",
    "get_walkthrough",
    "save_walkthrough",
    "save_walkthrough_overview",
    "save_walkthrough_flow",
    "add_reviewed_note",
    "review_note",
    "validate_walkthrough",
  ]) {
    assert.ok(names.has(name), name);
    assert.ok(adapter.includes(name), name);
  }
  assert.match(adapter, /only the English lines/);
  assert.match(adapter, /not JavaScript execution/);
  assert.match(adapter, /Variables `notApplicable` reasons/);
  assert.match(adapter, /do not automatically focus\/open the lesson Overview/);
});

test("approved English-only cards and Flow bind through real Codepath tools without invented program Variables", async (t) => {
  const scratch = fs.mkdtempSync(path.join(os.tmpdir(), "cp-teaching-skill-"));
  let service;
  t.after(async () => {
    await service?.close();
    fs.rmSync(scratch, { recursive: true, force: true });
  });
  const project = fs.realpathSync(scratch);
  const text = read("examples/learning-steps.txt");
  const source = `export const lesson = \`\n${text}\`;\n`;
  fs.writeFileSync(path.join(project, "lesson.mjs"), source);
  service = await startProjectService(project, {
    assetsRoot: fileURLToPath(new URL("../dist/", import.meta.url)),
  });
  await service.call("inspect_source", { file: "lesson.mjs" });
  await service.call("read_source", { file: "lesson.mjs" });
  const created = await service.call("save_walkthrough", {
    title: "English teaching delivery fixture",
    overview:
      "# Delivery fixture\n\nTests source-linked English cards, not learner assessment or teaching quality.",
    steps: cards.map((card) => {
      const index = source.indexOf(card.instructions);
      assert.ok(index >= 0);
      const startLine = source.slice(0, index).split("\n").length;
      return {
        id: card.id,
        title: card.title,
        explanation: card.purpose,
        source: {
          file: "lesson.mjs",
          startLine,
          endLine: startLine + card.instructions.split("\n").length - 1,
        },
        evidence: "source",
      };
    }),
  });
  let current = await service.call("get_walkthrough", { id: created.id });
  const attachment = (step) => ({
    file: "lesson.mjs",
    fileHash: step.code.fileHash,
    startLine: step.code.startLine,
    startColumn: 0,
    endLine: step.code.endLine,
    endColumn: step.code.lines[step.code.endLine - 1].length,
    text: step.code.excerpt,
  });
  for (const card of cards) {
    const step = current.steps.find((step) => step.id === card.id);
    assert.equal(step.code.excerpt, card.instructions);
    assert.doesNotMatch(step.code.excerpt, /export const|[{};`]/);
    await service.call("add_reviewed_note", {
      walkthroughId: current.id,
      stepId: step.id,
      expectedRevision: current.revision,
      sourceHash: step.code.hash,
      fileHash: step.code.fileHash,
      body: card.note,
      author: "Skill fixture",
      attachments: [attachment(step)],
    });
    current = await service.call("get_walkthrough", { id: current.id });
  }
  await service.call("save_walkthrough_flow", {
    walkthroughId: current.id,
    expectedRevision: current.revision,
    graph: {
      version: 1,
      summary: graph.summary,
      nodes: graph.nodes.map((node) => {
        const step = current.steps.find((step) => step.id === node.id);
        return {
          ...node,
          stepId: step.id,
          sourceHash: step.code.hash,
          attachment: attachment(step),
        };
      }),
      edges: graph.edges.map((edge) => ({
        ...edge,
        basis:
          "The reviewed English teaching script describes this human sequence or correction, not JavaScript execution.",
      })),
    },
  });
  current = await service.call("get_walkthrough", { id: current.id });
  assert.equal(current.flowState.status, "current");
  assert.deepEqual(
    current.flow.edges.map(({ from, to, kind, label }) => ({
      from,
      to,
      kind,
      label,
    })),
    graph.edges
  );
  const withoutException = await service.call("validate_walkthrough", {
    walkthroughId: current.id,
    expectedRevision: current.revision,
  });
  assert.equal(withoutException.ready, false);
  const before = fs.readFileSync(
    path.join(project, ".codepaths/workspace.json"),
    "utf8"
  );
  const validated = await service.call("validate_walkthrough", {
    walkthroughId: current.id,
    expectedRevision: current.revision,
    notApplicable: current.steps.map((step) => ({
      stepId: step.id,
      sourceHash: step.code.hash,
      fileHash: step.code.fileHash,
      variables:
        "This selected excerpt contains English teaching instructions and no programming bindings; the storage declaration is outside it.",
    })),
  });
  assert.equal(validated.ready, true);
  assert.equal(validated.issueCount, 0);
  assert.ok(
    current.steps.every((step) =>
      step.notes.every((note) => !note.variableName)
    )
  );
  assert.equal(
    fs.readFileSync(path.join(project, ".codepaths/workspace.json"), "utf8"),
    before,
    "binding validation is read-only"
  );
});
