// Documentation regression checks, not model execution, semantic grading,
// observed learner performance, or evidence that the tutoring is effective.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { marked } from "marked";

const skillRoot = new URL("../skills/guided-study/", import.meta.url);
const fixtureRoot = new URL("./fixtures/guided-study/", import.meta.url);
const read = (root, name) => fs.readFileSync(new URL(name, root), "utf8");
const skill = read(skillRoot, "SKILL.md");
const sources = read(skillRoot, "references/sources.md");
const assessment = read(skillRoot, "references/assessment.md");
const progress = read(skillRoot, "references/progress.md");
const chapter = read(fixtureRoot, "chapter.md");
const cases = read(fixtureRoot, "acceptance-cases.md");

function tableRows(markdown, firstHeader) {
  const table = marked
    .lexer(markdown)
    .find(
      (token) => token.type === "table" && token.header[0].text === firstHeader
    );
  assert.ok(table, `Missing table: ${firstHeader}`);
  return table.rows.map((row) => row.map((cell) => cell.text));
}

test("importance rubric documents criteria and explicit treatment expectations", () => {
  assert.deepEqual(
    tableRows(sources, "Criterion").map(([criterion]) => criterion),
    ["Centrality", "Dependency", "Consequence", "Transfer", "Author emphasis"]
  );
  const treatments = tableRows(sources, "Treatment");
  assert.deepEqual(
    treatments.map(([treatment]) => treatment),
    ["Understand and apply", "Explain briefly", "Locate and use", "Duplicate"]
  );
  for (const [, expectation] of treatments) assert.ok(expectation.length > 0);
  assert.match(sources, /not points to total or a threshold/);
  assert.match(
    sources,
    /rationale naming the relevant criterion and source evidence/
  );
  assert.match(
    sources,
    /core objective\*\* is an observable ability attached to an understand-and-apply item/
  );
  assert.match(
    skill,
    /Assign each mapped item a treatment and source-grounded rationale/
  );
});

test("source policy protects caveats and distinguishes repetition from new contributions", () => {
  assert.match(
    sources,
    /lack of a heading or exercise is not a reason to omit it/
  );
  assert.match(
    sources,
    /single consequential caveat can require deep teaching/
  );
  assert.match(sources, /not a license to collapse merely similar examples/);
  assert.match(
    sources,
    /preserve any new condition, distinction, or application separately/
  );
  assert.match(
    sources,
    /provisionally keep the item at the deeper plausible treatment/
  );
  assert.match(
    sources,
    /Do not downgrade material to fit a short session or reduce card counts/
  );
});

test("assessment policy uses mapped abilities rather than textbook exercise availability", () => {
  assert.match(assessment, /not whichever topics happen to have exercises/);
  assert.match(
    assessment,
    /Correct an unsupported treatment before building the assessment/
  );
  assert.match(assessment, /Add questions for missing objectives/);
  assert.match(assessment, /Untested neighboring core objectives stay queued/);
  assert.match(assessment, /never to make a weak performance count as a pass/);
  assert.match(
    assessment,
    /Do not turn every mapped item into a separate question or flashcard/
  );
});

test("reference-use policy separates permitted lookup from hints and closed-source recall", () => {
  assert.match(
    assessment,
    /test that reasoning with the relevant reference available/
  );
  assert.match(
    assessment,
    /cannot establish closed-source recall of its contents/
  );
  assert.match(assessment, /Hints or revealed solutions remain aided evidence/);
  assert.match(
    skill,
    /Use closed-source retrieval unless the objective explicitly assesses reference selection or use/
  );
  assert.match(
    progress,
    /record permitted resources and distinguish independent selection\/application from closed-source recall/
  );
});

test("consolidation policy challenges the map and preserves valid evidence while restoring gaps", () => {
  const consolidation = skill
    .split("## 4. Consolidate the chapter\n")[1]
    ?.split("## 5.")[0];
  assert.ok(consolidation);
  assert.match(
    consolidation,
    /a completed map cannot certify its own completeness/
  );
  assert.match(
    consolidation,
    /unheaded material, examples, tables, figures, and exercises/
  );
  assert.match(
    consolidation,
    /prerequisite or correctness-changing caveat assigned too light a treatment/
  );
  assert.match(
    consolidation,
    /Restore omissions to the queue and revise weak treatment choices/
  );
  assert.match(consolidation, /Preserve valid prior evidence/);
  assert.match(
    consolidation,
    /do not award them a neighboring objective's pass/
  );
  assert.match(consolidation, /prevent a claim of full chapter completion/);
});

test("progress storage has a discoverable private default and preserves existing identities", () => {
  assert.match(progress, /~\/\.codepath\/studies\/<study-id>\/record\.md/);
  assert.match(progress, /agreement before the first write of learner history/);
  assert.match(progress, /Do not silently create a second record/);
  assert.match(
    progress,
    /outside the source repository and installed skill package/
  );
  assert.match(progress, /Never overwrite an unrelated record/);
  const template = progress.match(/```markdown\n([\s\S]*?)```/)?.[1];
  assert.ok(template);
  for (const field of ["Record:", "Storage mode:", "Last verified save:"]) {
    assert.ok(template.includes(field), `Missing storage field: ${field}`);
  }
});

test("tutor exposes verified progress at startup, resumption and each substantive turn", () => {
  assert.match(
    skill,
    /Read \[progress.md\]\(references\/progress.md\) at session start/
  );
  assert.match(
    progress,
    /first study response, every resumption, and each checkpoint/
  );
  assert.match(progress, /clickable Markdown link and the exact record path/);
  assert.match(progress, /before ending each substantive tutoring turn/);
  assert.match(progress, /read the saved record back/);
  assert.match(progress, /pending question without its answer/);
  assert.match(progress, /Do not report “saved” based only on a write attempt/);
  assert.match(progress, /no verified persistent record/);
  assert.match(
    progress,
    /Never put assessment answers or rubric details in the status line/
  );
});

test("saved record template retains treatment rationale, resource scope and consolidation audit", () => {
  const template = progress.match(/```markdown\n([\s\S]*?)```/)?.[1];
  assert.ok(template);
  for (const field of [
    "Treatment",
    "Rationale / uncertainty",
    "Objective / retained item / next action",
    "permitted resources",
    "## Consolidation audit",
    "Source portions reinspected",
    "Treatment corrections and source-grounded reasons",
    "Completion claim and its limits",
  ]) {
    assert.ok(template.includes(field), `Missing saved field: ${field}`);
  }
  assert.match(progress, /lacks a coverage map or treatment rationales/);
  assert.match(progress, /preserve existing valid performance evidence/);
  assert.match(
    progress,
    /A new core objective does not inherit a neighboring objective's pass/
  );
  assert.match(
    progress,
    /keep any reconstruction that could reveal its solution out of the learner-facing response/
  );
});

test("resumption repair is required before returning a pending question", () => {
  const continuation = skill.match(/For a continuation,[^\n]+/)?.[0];
  assert.ok(continuation);
  assert.match(continuation, /complete the silent record-repair gate/);
  assert.ok(
    continuation.indexOf("record-repair gate") <
      continuation.indexOf("Resume a pending learner answer"),
    "Record repair must precede the pending-answer shortcut"
  );
  const gate = progress
    .split("## Resumption repair gate\n")[1]
    ?.split("\n## ")[0];
  assert.ok(gate);
  assert.match(gate, /even when a learner question is already pending/);
  assert.match(gate, /Check every inspected in-scope item/);
  assert.match(gate, /Save repairs to the same record and read it back/);
  assert.match(
    gate,
    /Do not merely reconstruct missing fields in working memory/
  );
  assert.match(
    gate,
    /Keep the pending question and its evidence state unchanged/
  );
  assert.match(gate, /Only after this gate/);
});

test("runtime code questions preserve syntax and distinguish deliberate syntax diagnosis", () => {
  assert.match(
    assessment,
    /runtime-reasoning question must be syntactically valid as presented/
  );
  assert.match(assessment, /preserve newlines and indentation/);
  assert.match(assessment, /label pseudocode explicitly/);
  assert.match(assessment, /non-executing syntax check/);
  assert.match(assessment, /Do not execute untrusted source code/);
});

test("manual regression fixtures distinguish expected behavior from recorded results", () => {
  const locators = [...chapter.matchAll(/^\[([A-Z]\d+)\]/gm)].map(
    ([, locator]) => locator
  );
  assert.deepEqual(locators, ["P1", "M1", "M2", "E1", "E2", "E3", "T1", "Q1"]);
  const planningRows = tableRows(cases, "Source locator");
  for (const [locator] of planningRows) {
    for (const id of locator.match(/[A-Z]\d+/g) ?? []) {
      assert.ok(locators.includes(id), `Unknown fixture source locator: ${id}`);
    }
  }
  for (const id of locators) {
    assert.ok(
      planningRows.some(([locator]) => locator.includes(id)),
      id
    );
  }
  const scenarios = cases.split(/^## Case \d+: /m).slice(1);
  assert.equal(scenarios.length, 6);
  for (const scenario of scenarios) {
    for (const field of ["**Setup:**", "**Pass:**", "**Fail:**"]) {
      assert.ok(scenario.includes(field), `Missing scenario field: ${field}`);
    }
  }
  assert.match(
    cases,
    /manual behavioral acceptance cases, not recorded tutor results/
  );
  assert.match(
    cases,
    /model\/version, supplied context, actual output, pass\/fail/
  );
  assert.match(
    cases,
    /Do not treat these expected outputs as actual learner evidence/
  );
  for (const token of marked.lexer(cases)) {
    marked.walkTokens([token], (entry) => {
      if (entry.type === "link") {
        assert.ok(fs.existsSync(new URL(entry.href, fixtureRoot)), entry.href);
      }
    });
  }
});
