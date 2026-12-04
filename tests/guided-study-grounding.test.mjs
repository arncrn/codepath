// Written-contract checks only, not execution of an AI tutor or proof that
// a lesson is correct, evidence was inspected, or a learner retained it.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

const root = new URL("../skills/", import.meta.url);
const read = (name) => fs.readFileSync(new URL(name, root), "utf8");
const skill = read("guided-study/SKILL.md");
const progress = read("guided-study/references/progress.md");
const grounding = () => {
  const file = new URL("guided-study/references/grounding.md", root);
  assert.ok(fs.existsSync(file), "Missing portable grounding workflow");
  return fs.readFileSync(file, "utf8");
};

test("guided study requires teaching artifacts as well as Anki exports", () => {
  assert.match(skill, /Read \[grounding.md\]\(references\/grounding.md\)/);
  assert.match(skill, /teaching cards, Flow, and a source-grounded summary/);
  assert.match(grounding(), /units\/<unit-id>\/cards\.md/);
  assert.match(grounding(), /units\/<unit-id>\/flow\.md/);
  assert.match(grounding(), /units\/<unit-id>\/summary\.md/);
  assert.match(grounding(), /Prepare path, not its Study handoff/);
  assert.match(grounding(), /Anki Q&A exports remain a separate deliverable/);
  const client = read("guided-study/agents/openai.yaml");
  assert.match(client, /linked teaching cards, Flow, and a source-grounded/);
  assert.match(client, /verified progress record and artifact links/);
});

test("local studies route through a real fail-closed checker without claiming universal enforcement", () => {
  const checker = read("guided-study/references/checker.md");
  assert.match(skill, /follow \[checker.md\]\(references\/checker.md\)/);
  assert.match(grounding(), /check-grounding\.mjs/);
  assert.match(checker, /before each substantive tutoring response/);
  assert.match(checker, /no partial answer-bearing packet/);
  assert.match(checker, /Never blindly recompute digests/);
  assert.match(checker, /not an installed hook/);
  assert.match(checker, /local checker unavailable/);
  assert.match(checker, /output is truncated/);
});

test("saved registry connects source evidence, objectives and all teaching representations", () => {
  const template = progress.match(/```markdown\n([\s\S]*?)```/)?.[1];
  assert.ok(template);
  for (const field of [
    "## Grounding artifacts",
    "Cards artifact / IDs",
    "Flow artifact / node IDs",
    "Summary artifact / section",
    "Source identity/version / locators",
    "Status / last source check",
    "Published guide",
    "Local checker index",
    "## Grounding check",
    "Evidence retrieved",
    "Artifacts loaded",
    "Blocked claims",
  ]) {
    assert.ok(template.includes(field), `Missing grounding field: ${field}`);
  }
  const reference = grounding();
  assert.match(reference, /stable teaching-card IDs/);
  assert.match(reference, /every Flow node to teaching-card IDs/);
  assert.match(reference, /Each summary section links/);
  assert.match(reference, /original source, not just the storage carrier/);
});

test("turn workflow loads history and teaching artifacts before source verification and response", () => {
  const loop = grounding().split(
    "## Before each substantive tutoring turn\n"
  )[1];
  assert.ok(loop);
  const actions = [
    "1. **Load history.**",
    "2. **Load teaching artifacts.**",
    "3. **Retrieve source evidence.**",
    "4. **Prepare the response.**",
    "5. **Persist and verify.**",
  ];
  let previous = -1;
  for (const action of actions) {
    const index = loop.indexOf(action);
    assert.ok(index > previous, `Missing or out-of-order action: ${action}`);
    previous = index;
  }
  assert.match(loop, /Do not grade from the summary or chat memory alone/);
  assert.match(loop, /Do not mark the question answered/);
  assert.match(progress, /Reload the relevant teaching artifacts/);
});

test("missing or changed artifacts cannot silently turn into verified grounding", () => {
  const reference = grounding();
  assert.match(reference, /missing, stale, contradictory, or unreadable/);
  assert.match(reference, /block the affected claim or assessment/);
  assert.match(
    reference,
    /Rebuild missing content from inspected source evidence/
  );
  assert.match(reference, /Preserve valid prior learner evidence/);
  assert.match(reference, /source-checked.*not.*learner competence/);
  assert.match(reference, /not a runtime-enforced retrieval gate/);
});

test("Codepath publication records a real destination and original-source provenance", () => {
  const reference = grounding();
  assert.match(
    reference,
    /\[Codepath delivery adapter\]\(\.\.\/\.\.\/source-to-lesson\/references\/codepath-publishing\.md\)/
  );
  for (const operation of [
    "project_overview",
    "get_walkthrough",
    "save_walkthrough",
    "save_walkthrough_overview",
    "save_walkthrough_flow",
    "validate_walkthrough",
  ]) {
    assert.ok(reference.includes(operation), operation);
  }
  assert.match(reference, /expectedRevision/);
  assert.match(reference, /flowState\.status/);
  assert.match(reference, /local draft.*not published/);
  assert.match(reference, /Carrier hashes do not verify the original resource/);
});

test("visible grounding status avoids diagnostic spoilers and private-history publication", () => {
  const reference = grounding();
  assert.match(reference, /Never auto-open/);
  assert.match(reference, /neutral link labels/);
  assert.match(reference, /private learner answers.*out of shared/);
  assert.match(reference, /chat-only.*no filesystem or Codepath writes/);
  assert.match(reference, /Do not silently downgrade/);
  assert.match(
    reference,
    /read back each changed artifact before updating the record/
  );
  assert.match(reference, /Grounding:/);
});
