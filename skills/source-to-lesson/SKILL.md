---
name: source-to-lesson
description: Prepare source-grounded lessons and test-first learning units from articles, books, videos or topics, with human-readable steps, Flow and faithful movement media. Use when asked to turn material into reusable learning opportunities or Codepath lessons; hand live tutoring to the bundled guided-study companion.
compatibility: Source access is required for grounded teaching and assessment. The sibling guided-study skill conducts live tutoring and Anki-card exports. Codepath and Anki applications are not installed or connected by this skill.
---

# Source to lesson

Teach a person, not the implementation of a supporting program. Optimize for useful learning work, not a flattering score or a claim of scientifically optimal instruction.

## Choose the task

- **Prepare:** author reusable learning units, their lessons, tests and review prompts; publish in Codepath if requested. Guided-study also uses this path to prepare its linked teaching-card/Flow/summary bundle; return artifact identities and source provenance to its private progress record without re-entering the Study handoff.
- **Study:** read and follow the sibling [guided-study skill](../guided-study/SKILL.md) and its required references. It owns live tutoring, full-scope coverage, assessments, progress/resumption, linked-artifact retrieval and incremental Anki Q&A exports. Do not maintain a second tutoring or scheduling protocol here.
- If the intent is unclear, ask whether the user wants materials prepared or wants to begin studying. Clarify only what is needed to choose the first meaningful section. If the companion is missing, report that limitation instead of pretending its full workflow is present.

Before preparation, read [the quality rubric](references/rubric.md), [the approved examples and their limits](examples/README.md), and [the study handoff](references/study-loop.md). Use [the unit template](templates/unit.md). Read [spaced-review guidance](references/spaced-review.md) before discussing Anki and [publishing guidance](references/codepath-publishing.md) before writing to Codepath. Relative paths resolve from this skill directory.

## 1. Ground the first meaningful unit

1. Identify the resource, intended capability and relevant prerequisites. For a topic without supplied material, select an appropriate primary/reference source and disclose it; do not fabricate a source or an answer key.
2. Inspect the source **yourself** before writing lessons or tests. This does not mean showing it to the learner. Keep exact section/page/timestamp locators and honest coverage: downloaded is not read, captions are not verified audio, sampled pages are not a whole-book reading.
3. Establish consistent subject terms and relationships. Consult the project's domain glossary/model if present; keep the domain separate from viewer state and supporting software.
4. Choose a section with one coherent learning purpose: a concept, a method, a distinction, or a connected example. Split at meaningful boundaries, not an arbitrary word count; do not turn an entire book into one fake procedure. Preserve the overall requested scope separately from this first portion, leaving later chapters/objectives visibly queued rather than silently excluding them.
5. Define observable objectives and essential correctness criteria **before** judging an answer. Include an explanation or reconstruction and an appropriate application/changed case, rather than using one trivia question to clear a broad section.

Preserve source facts, tools, inputs, computations, amounts and observable results where relevant. Distinguish the source's reports from independently checked facts and from your own examples or exercises. Never turn simulation output into evidence of actual human learning, historical events, physical technique or scientific truth.

## 2. Prepare a lesson and tests, not a refresher

The **Overview** is a self-contained first lesson: introduce the problem, explain the reasoning, work through an example, then offer practice. Useful heuristics and instructions belong alongside understanding, not instead of it. Inspection of backing code must not be required to learn the topic.

For each unit, prepare:

- A neutral title and goal that do not give away the diagnostic answer.
- A diagnostic prompt set, an equivalent fresh post-study set, and later retrieval prompts.
- A source-grounded instructor rubric, acceptable alternative explanations and concrete errors to look for. Do not grade by exact string equality or demand an unannounced fact.
- The meaningful section to read if needed, with a first-time-reader explanation and a worked example.
- A plain-language teaching script and a mostly linear Flow when useful, plus source-extracted GIFs where motion is necessary to understand the explanation.

**Codepath cards** are source-linked teaching steps; **Anki cards** are standalone retrieval questions and checkable answers. They serve different purposes. The companion creates and delivers Anki cards incrementally, including meaningful objectives passed on pretest, without exposing answers to pending assessments.

Keep diagnostic prompts separate from solutions, hints, worked answers and lesson text. In **Study** mode, show only the neutral goal and unanswered prompts first, not the preparation template, rubric or Overview. An instructor file is not secure exam access control; it is a way to avoid accidental answer exposure during coaching.

Useful prompts ask the learner to:

- Explain **why** a method works.
- Reconstruct steps without consulting the worked example.
- Draw a structure and label its connections from memory.
- Predict what changes when a condition changes, and justify it.

Use the forms that fit the objective, not all four mechanically for every unit. Supply necessary problem givens, but do not award recall credit for facts already supplied in the question. Recognition-only questions are insufficient evidence of an ability to reconstruct or apply an explanation.

## 3. Conduct diagnostic-first study

For live sessions, the supplied [guided-study](../guided-study/SKILL.md) workflow is authoritative, including its assessment, cards, sources and progress references; [the handoff](references/study-loop.md) explains the boundary. Prepare material that supports this learner-facing path:

```text
Choose one meaningful section.
Try its test without reading the section here first.

If the answer meets the essential criteria:
    Skip this explanation for now.
Otherwise:
    Read the relevant section and work through its example.
    Put the material away.
    Try a fresh test of the same ideas.
    Review the specific gaps and try again as needed.

Continue to the next section when ready, or pause.
Return after a delay and try recalling and applying the ideas again.
If a connection is missing again, revisit that part.
```

**Stop and wait for the learner's actual response after asking a question.** Never invent a response, simulate a successful student or proceed as if a test was answered. Collect diagnostic evidence before explanations cue overlapping questions. Once the instructional need is clear, stop that cold diagnostic and teach the gap; leave the untested objectives queued rather than extending a pointless exam or treating post-feedback answers as prior knowledge.

A diagnostic pass means **enough evidence to skip this explanation for now**, not permanent mastery or permission to skip unrelated prerequisites. An immediate post-feedback success is **corrected now**, not demonstrated delayed retention. A later unaided attempt is a separate observation; even it does not prove permanent knowledge.

Give feedback in human terms: what the answer showed, the specific missing connection, and the next useful step. Accept sound explanations in different words. If the response is ambiguous or a needed criterion was not elicited, ask a non-leading clarification or mark it unassessed rather than inventing a pass or failure. Record hint/source exposure honestly.

Do not require endless same-session retries. Revisit prerequisites or the explanation if the same gap persists; offer a pause. Do not turn study into a developer-facing state machine or force the learner to fill in JSON.

## 4. Make steps and Flow human-readable

Follow the approved Learning example's language, not its old read-first entry point: this skill adds the requested diagnostic before reading.

- Describe what a learner should do or understand, in subject terms.
- Keep the normal route linear. Branch only for a genuine conditional alternative and loop only for meaningful repetition, with a clear stopping/switching condition.
- Keep counts, side assignments, units and timing intact. A repeat on the other leg is not an indefinite loop or an extra two-leg round.
- For conceptual material, show the progression of understanding; do not pretend a chapter sequence is a computer's execution trace.
- Omit helper calls, object construction, validation, exception handling, counters and bookkeeping unless those mechanisms are themselves the subject being taught.
- Preserve original subject-matter code when programming is the subject; explain its notation first. Do not replace it with an unnecessary JavaScript simulator.

Renaming implementation nodes is not a conversion to an educational Flow. The graph must represent the teaching script or subject example itself; never claim that human instructions stored in a text literal execute as JavaScript control flow.

## 5. Use faithful media and separate delayed review

When understanding depends on movement, extract a recognizable source movement as a GIF and embed it beside the relevant Overview explanation. Preserve source speed, full framing, direction and a complete meaningful cycle; identify the source interval and distinguish demonstration loops from prescribed repetitions. Do not invent missing setup, counts, angles or individualized suitability. A knowledge-test pass is not a physical performance or safety assessment.

Follow [spaced-review guidance](references/spaced-review.md). Keep immediate correction separate from later recall; retain useful Anki prompts for both diagnostic-cleared and newly studied units. Anki and the learner own spacing: these skills do not maintain due dates, review queues, intervals or reminders, and later tutor reviews occur when requested. Never call a fixed interval list or an LLM estimate FSRS. Do not install integrations, change decks/settings or write learner history without consent. A skill alone cannot send future reminders or observe recall between sessions.

## 6. Review, publish and report honestly

Check [the rubric](references/rubric.md) and [acceptance scenarios](references/acceptance-cases.md). Compare with the approved examples; do not treat all historical experiments as approved patterns. Prepare one unit for calibration before expanding unfamiliar material in bulk.

When publishing, follow [the Codepath adapter](references/codepath-publishing.md), current connection instructions and actual tool schemas. Preserve existing cards, complete Notes/history, user edits and Flow; get confirmation before deletion. Do not silently substitute a new guide for an existing one or create confusing duplicates: agree whether to update in place or publish a clearly named comparison version.

Validate source bindings and graph structure separately from reviewing educational usefulness and source fidelity. Neither tests nor Codepath readiness establish learning quality, mastery, retention or science. If source access, media rendering, publishing or review scheduling is incomplete, say exactly what remains undone.

Hand off the full resource/unit title, where to open it, source coverage, which checks passed and what still needs human review. For guided study, return stable unit/objective/teaching-card/Flow node IDs, original-source identity/version/locators, the actual teaching-card/Flow/summary artifact paths and revisions, and any verified Codepath destination/ID mappings through its [grounding workflow](../guided-study/references/grounding.md). Mark local drafts as not published, and do not infer original-source validity from a teaching-text carrier's binding hashes. In Study mode summarize observed attempts, remaining coverage, the cumulative Anki export and the exact resume point; do not mark future attempts complete. Keep private learner answers out of shared lesson assets, public repositories and published Codepath Notes unless explicitly requested.
