# Anki Q&A cards

This reference covers Anki retrieval cards, not the teaching cards, Flow and summary required by [grounding.md](grounding.md). Keep their identities and completion states separate; link both representations to the same source items/objectives without treating an exported deck as a teaching bundle or learner-performance evidence.

Create copyable cards for the material studied or demonstrated on pretest. Anki and the learner own review scheduling. Build cards after feedback resolves each meaningful concept or mistake; deliver them at the mandatory checkpoint triggers in SKILL.md. Finalize answers only after the relevant assessment so card backs do not spoil pending questions. If the learner explicitly requests all cards up front, provide them and record that later checks are no longer cold pretests for the exposed content.

## Incremental workflow

1. Load the existing export and objective-to-card index at session start. Reconcile studied and pretest-passed objectives against delivered cards; repair missing ready cards before new teaching. Preserve existing fronts when they pass the standalone-context gate below; rewrite defective fronts and preserve the export identity.
2. After feedback, capture each meaningful retrieval target while its source and misconception are available. Link it to an objective. A learner's incorrect answer can produce a valuable corrected card; do not wait for a mastery designation.
3. Track ready-but-undelivered cards and substantive learner responses since the oldest became ready. Keep unresolved source claims or answers to pending assessments separately pending, with reasons; these do not block delivery of settled cards.
4. At a delivery checkpoint, validate and deliver the cumulative export, then record new/updated counts, total delivered, covered objectives, and the remaining backlog. Reset the response counter only after actual delivery. Show a small preview when useful; do not repeatedly print the entire deck.
5. Before handing off a section, reconcile its meaningful objectives: each has delivered card IDs, an explicit pending reason, or an appropriate reference/practice-only treatment. Card counts alone do not prove adequate coverage. If saving fails, deliver copyable cards and report the file limitation.

## Design useful cards

- Give each front one clear retrieval target with enough context to stand alone months later when shuffled away from the source, conversation, and neighboring cards. Name the relevant subject/system and necessary conditions instead of relying on "this," "it," "the procedure," or a previous card.
- Make the back concise and checkable: the answer, a short reason where helpful, essential qualifications, and a compact source locator. Preserve exceptions that change the answer.
- Cover concepts, causal explanations, important distinctions, method choices, and small applications as well as essential facts. Use corrected misconceptions as useful targets.
- Split unrelated multi-part questions. Keep related steps together when recalling the sequence is the target. Use a separate application card where it adds transfer value.
- Base answers on inspected source content and verified solutions. Label external additions. Hold unresolved or contradictory claims for clarification rather than creating confidently incorrect cards. For video, cite original-media timestamp ranges and preserve later corrections, implementation limits and unperformed-test caveats; do not turn uncertain ASR/OCR, an intermediate bug, or a tentative numeric suggestion into a confident answer. The front must stand alone without replaying the video or remembering an unnamed on-screen example.
- Write original concise prompts and answers. A textbook exercise can guide a card, but a large copied problem or chapter summary usually belongs in practice material rather than on a flashcard.
- Retain meaningful cards for objectives passed on pretest; deduplicate against cards already exported. Honor requests to omit known material. The source coverage map still records the pass.

These are practical card-writing rules, not a claim that a specific card count or format guarantees retention. Avoid creating one card per sentence or making trivial cards merely to raise the count. Where useful source content is best retained as a reference or long-form exercise, record that treatment rather than forcing it into flashcards.

## Standalone-context gate

Review every front in isolation before delivery. A learner returning months later must be able to identify the exact task without remembering the tutorial or reviewing another card first.

- Define every nonstandard procedure name, code identifier, formula symbol, comparison target, and scenario condition needed to answer.
- Put the minimal relevant code, recurrence, signature, formula, or behavioral contract on code-tracing and application fronts. A name such as `compose`, `fastExpt`, or `accumulate` is insufficient when its definition can vary.
- Name both sides of a comparison. Define formula symbols and state constraints such as endpoint rules, evaluation order, or initial state when they determine the answer.
- Supply context, not the solution. If enough standalone context would reveal the answer or make the card unwieldy, use a smaller concept card plus a separate practice exercise, or record the material as reference/practice-only.
- Treat card order as nonexistent. No card may require a previous card, a fresh conversation, or a hidden worked example.

For each card, ask: **Could the learner understand exactly what is being requested six months from now if this were the only card shown?** Rewrite until yes.

## Copy and import format

Default to Anki Basic Q&A with two fields: Front and Back. Provide a copyable plain-text code block containing tab-separated rows with no ordinary header row: each row is one question, one actual tab, and its answer. Use actual tab separators rather than written escape sequences or a Markdown table. Keep source references in the Back field so no extra note fields are required.

For a saved export, use a UTF-8 plain-text `.txt` file containing the same tab-separated rows. Include `#separator:Tab` and `#html:false` as file directives when useful. Keep fields to one line and replace embedded tabs/newlines with spaces. Use a standard delimited-text writer to escape literal quotes correctly. Add further columns or cloze syntax only if the learner requests them.

Give one concise handoff instruction: map the first field to Front and the second to Back in a Basic note type. The copyable text can also be used to fill cards manually; do not claim pasting a whole block into Anki's Add window creates multiple notes. For larger sets, save the export and show only a small preview. Follow the persistent-file workflow for deliverables, preserving an existing export's identity on updates; honor chat-only preferences.

Keep front wording stable when updating only a card's answer, because Anki's text import can use the first field for duplicate matching. Correct a front that fails the standalone-context gate even though its text changes, and record that migration in the study record so the learner can replace the defective note rather than silently creating a duplicate. Record card IDs/source-objective mappings and export versions in the study record, not as extra fields forced into the learner's cards. Mark cards delivered only after the copyable content or saved file is available. Do not infer that they have been imported or reviewed.

## Check before delivery

Verify that each row has exactly two nonempty fields, fronts are unique within the export, answers match the source and question, and all fields remain readable after tab-separated parsing. Apply the standalone-context gate to every front, not only newly added cards. Check no future assessment answer is accidentally revealed. Record which objectives have cards and which use a different practice format.

**Complete when:** the learner has valid, source-grounded, copyable or importable Q&A cards and their export identity is recorded. Keep due dates, intervals, review queues, reminders, and Anki scheduling controls outside this skill.

Format reference: [Anki Manual — Text Files](https://docs.ankiweb.net/manual/importing/text-files), checked 2026-10-14. Recheck if changing import mechanics.
