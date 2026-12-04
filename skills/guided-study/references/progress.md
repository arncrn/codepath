# Study record and resumption

## Store one current record per source and learning goal

Use the available persistent-file workflow, including the Library skill when available. Create a small Markdown record when a session begins, before the first assessment question, and update that same record before ending each substantive tutoring turn as well as at checkpoints. Persist the actual learner evidence, current coverage, and next action, including the pending question without its answer. Do not invent a learner response to finish a save. Keep extraction caches temporary. Record stable source references so the text can be reacquired; a transient local path alone is insufficient for cross-session resumption.

Honor an explicit chat-only preference. Keep the record in the current conversation in that case and provide a portable resume block at the end. Never promise recall across new conversations without accessible saved state. Claim a persistent save only after it succeeds.

Save the learner's goals, coverage map, pretest and lesson evidence, misconceptions, linked teaching-artifact identities/source provenance, and Anki card-export references; avoid storing unrelated personal details or entire copied chapters. Keep these records outside the skill package. Use the current saved version when resuming and preserve its file identity when updating. Leave scheduling to Anki: maintain no due dates, review queue, interval calculations, or reminders.

## Find and expose the record

1. Reuse a supplied record path, a previously agreed persistent Library identity, or the record already linked in this conversation. Read it and confirm the source and learning goal before updating. Do not silently create a second record when resuming or when an existing file cannot be read. If the identity is ambiguous, ask which record to use; do not search unrelated private directories or invent missing history.
2. For a new local study, propose `~/.codepath/studies/<study-id>/record.md` as the default, outside the source repository and installed skill package. Expand `~` to the actual user home when using tools or showing links. Choose a readable source-and-goal slug; inspect any existing candidate before creating it. Never overwrite an unrelated record; choose a distinct suffix for a genuinely new source/goal. Use an already agreed private location instead when supplied. Obtain the learner's agreement before the first write of learner history unless permission for that location has already been given. Combine this with the one compact setup question when needed; do not start collecting assessment history while consent is unresolved.
3. On the first study response, every resumption, and each checkpoint, show a clickable Markdown link and the exact record path (or the real persistent Library link/identity). Label a proposed path as **not yet saved** until the initial write and readback succeed. Do not link a nonexistent file as though it were a saved record. Do not substitute a generic claim such as “progress tracked” or “I'll remember.” At resumption, keep repair details instructor-side but show the verified record identity before the pending question.
4. After each required save, read the saved record back and verify the source/goal, updated learner evidence, coverage, pending question, and exact next action against the intended update. For a new record, verify its initial scope and unassessed state; do not imply that later source mapping is complete. Record the last verified save time in the record as part of the update, but report success only after readback confirms it. Do not report “saved” based only on a write attempt. If another writer changed the record, reconcile from fresh contents instead of overwriting their work.
5. Use a short learner-facing status line, for example: `Progress: [study record](<absolute-path>) — <exact record path> — saved and read back <time>; next: <objective ID>.` Keep it before the single substantive question; never append a second learning task. Never put assessment answers or rubric details in the status line. Ordinary turn updates may use the same compact line; initial, resumed, and checkpoint responses must expose the identity.
6. If writing or readback fails, say **no verified persistent record** for the current update, identify the failed operation and last verified save if known, and provide an answer-free portable resume block immediately, not just at session end. Preserve pending questions, observed evidence, remaining scope, and export identity in that block. Never claim a failed update replaced the last saved state. Offer repair or explicit chat-only continuation before collecting more learner history; do not silently continue as if persistence worked. For an explicit chat-only preference, state **chat-only — no progress file**, keep the portable record in the conversation, and make no filesystem writes.

The record is also the entry point to the current unit's teaching cards, Flow and summary. Follow [grounding.md](grounding.md) to build, register, reload and source-check those artifacts. For persistent local studies, maintain and check the structural index through [checker.md](checker.md), updating its reviewed byte digests only after the record and artifacts have been saved/read back. Keep their stable identities, source versions and local/published revisions separate from private learner history and Anki exports; do not treat a saved summary as independent source evidence.

These are required tutor actions, not a runtime-enforced storage gate or a guarantee that an external AI follows them. Report actual tool results, not presumed compliance.

## Coverage tracking

Keep the overall agreed scope separate from the current session's portion. Use source item IDs and retain queued items across sessions. Distinguish these fields:

- **Inspection:** uninspected, headings-only, or content inspected by the tutor. For video, record transcript availability/read status, audio verification, and actual visual inspection separately; processed audio, read ASR, sampled frames, and targeted clip review are different evidence. No blanket "watched" flag may stand in for these.
- **Treatment:** understand and apply, explain briefly, locate and use, or duplicate, using [sources.md](sources.md). Leave uninspected material provisional rather than inventing a final decision.
- **Rationale:** the relevant importance criterion and specific source evidence; include uncertainty or the source-grounded reason for a treatment change. Keep this separate from performance and session time.
- **Coverage:** queued, introduced, explained, learner-reported read, practiced, or demonstrated on pretest. A roadmap mention alone is introduced. A valid pretest pass covers only its assessed objectives and records their instruction as skipped. For locate-and-use items, record the usable locator and actual guidance delivered; merely assigning the treatment is not coverage. Duplicates link to the retained item's coverage without acquiring independent performance evidence.
- **Disposition:** in scope, explicitly excluded by the learner (record their choice and reason), or blocked (record the missing evidence).
- **Objective / retained item:** core objective IDs for understand-and-apply items; the related objective/item for supporting content and the retained item for duplicates. Preserve locators and usage guidance for reference items, with core objective IDs when selection or application itself requires assessment.
- **Performance:** the evidence states below, applied to specific objectives; brief explanation and reference availability alone establish no independent competence.

Queued material remains part of the learning commitment. A brief mention, a generic exercise, or success on one subtopic does not cover its neighboring subtopics. Record partial coverage at item level. Keep the map compact by grouping duplicates or functionally similar entries, with their distinct details visible as subitems. For long books, carry a chapter-level queue and expand inspected chapters as needed. For long videos, preserve the whole-source unit index, detailed timestamped items, source interval ledger, and cross-unit dependencies/corrections from [video.md](video.md); source preparation is not learner coverage. Keep provisional or blocked intervals visible until inspected. Use the inventory guidance in sources.md when reconciling omissions and assessment.md when deciding to bypass instruction.

Reuse a valid extraction cache; do not retranscribe unchanged media on every turn or resumption. Save source identity/version and reacquisition instructions as well as transcript/frame/clip provenance and private cache locators. A temporary cache path alone does not provide cross-session source access. If extracts disappear, reacquire the original source and only the evidence needed for the current action/repair; preserve the pending question, prior valid evidence, and whole-source inventory without inventing missing detail from summaries. Mark a source change or unavailable necessary evidence explicitly.

## Evidence states

| State | Required observation |
| --- | --- |
| Unassessed | No useful learner response yet. |
| Needs support | A response revealed a substantive error or missing prerequisite. |
| Aided | Correct response used hints, notes, a displayed solution, or close imitation of a just-worked answer. |
| Independent | An unaided explanation and a suitable new application are correct; one task may demonstrate both. Record scope/date and whether this was before teaching or after feedback. A qualified pretest pass permits skipping instruction. |
| Retained | A later observed unaided check demonstrates the objective again. Record the elapsed time and task if available; do not schedule a check or infer retention from card creation. |
| Deferred check / blocked | Assessment is intentionally queued for later, or unavailable evidence/source access prevents it. Record the reason; this does not establish coverage or exclude the material. |

Use separate reading coverage and performance fields. Preserve initial success when a later review exposes a gap; record current difficulty and the historical check rather than erasing either. Treat confidence ratings and an AI-delivered explanation as insufficient performance evidence. For reference-use objectives, record permitted resources and distinguish independent selection/application from closed-source recall; hints or revealed solutions remain aided. Do not convert a single item into a precise mastery percentage.

## Record shape

Use this compact structure; omit empty fields and expand only as needed:

```markdown
# Study record: <source> — <goal>

## Session
- Record: <absolute file path or persistent Library identity; conversation block for chat-only>
- Storage mode: <persistent / chat-only / blocked, with the operation and reason>
- Last verified save: <time intended for this write; confirmed only by successful readback, or none>
- Source: <title, edition, persistent identifier or reacquisition instructions>
- Version: <file metadata or fingerprint if available>
- Locators: <page/section convention or original-media timestamp scheme>
- Goal and deadline: <observable ability; date or none>
- Overall scope: <source/chapter/topic requested; explicit exclusions and learner choice>
- Current portion: <coverage item IDs for this session>
- Preferences: <language, mode, budget; Anki owns spaced repetition>
- Updated: <local date/time and timezone>
- Reading coverage: <inspected sections; headings-only, queued, or blocked portions>

## Video source preparation (omit for non-video sources)
- Media identity/version, original locator, duration and requested interval:
- Transcript: <origin/language, private artifact identity, availability/read ranges, alignment and uncertainty>
- Visual inspection: <actual sampled/targeted timestamps, method, required clips and unresolved details; not merely extracted>
- Global preparation status: <whole interval inventoried or provisional; not learner competence>
- Remaining source preparation: <unread/uninspected/blocked intervals and next action>

### Whole-source unit index
| Unit ID / coherent ability | Original-media ranges | Detailed item IDs | Cross-unit dependencies / corrections / qualifications | Preparation status |
| --- | --- | --- | --- | --- |

### Source interval ledger
| Original-media interval | Transcript availability / read status | Audio checked | Visual inspection / timestamps | Unit / item IDs | Gaps / next retrieval |
| --- | --- | --- | --- | --- | --- |

## Coverage map
| ID | Source section/item and distinct subtopics | Locator | Inspection | Treatment | Rationale / uncertainty | Coverage | Disposition | Objective / retained item / next action |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |

## Objectives
| ID | Ability | Coverage item IDs / source location | Current state | Observed evidence and date | Next check |
| --- | --- | --- | --- | --- | --- |

## Assessment decisions
| Item / objective IDs | Question/exercise and source | Before teaching or after feedback | Evidence, permitted resources, and assistance | Skip instruction / teach gap / unassessed |
| --- | --- | --- | --- | --- |

## Consolidation audit
- Source portions reinspected against the map and actual lesson:
- Omissions / distinct contributions restored to the queue (item IDs):
- Treatment corrections and source-grounded reasons, or no corrections needed:
- Core evidence gaps / unfinished supporting or reference coverage:
- Completion claim and its limits:

## Grounding artifacts
- Bundle location: <agreed private directory, persistent Library identities, or chat-only blocks>
- Local checker index: <grounding.json beside the local record, or unavailable with reason; never a claimed pass without a successful invocation>
- Published guide: <canonical Codepath project root, guide ID/title and saved revision, or not published with reason>
- Publication mappings: <local teaching-card/Flow node IDs to actual published IDs and revisions, if different>
- Learner exposure: <artifact/section shown or voluntarily opened; unshown answers stay private>

| Unit / objective IDs | Cards artifact / IDs | Flow artifact / node IDs | Summary artifact / section | Source identity/version / locators | Status / last source check |
| --- | --- | --- | --- | --- | --- |

## Grounding check
- Action and objective IDs: <next question, actual feedback or teaching action>
- Artifacts loaded: <actual paths/identities, revisions and relevant card/node/summary IDs>
- Evidence retrieved: <original-source identity/version, exact locators and modality/inspection limits>
- Blocked claims: <precise missing, stale or contradictory evidence and recovery action, or none>
- Checked: <time and semantic/source checks actually performed; not a blanket whole-source claim>
- Local checker: <last actual result/limitation; current snapshot digests come from the final private tool packet, not self-referential record fields>

## Anki cards
- Export: <filename, persistent ID/version, or chat-only block>
- Card IDs and objective/source mappings: <compact index>
- Delivery state: <draft / delivered; import and review unknown unless reported>
- Ready but undelivered cards / pending reasons / other practice formats:
- Last delivery: <covered objective IDs; new/updated and total counts>
- Backlog counter: <substantive learner responses since oldest ready undelivered card; zero if none>

## Resume
- Current section and loop stage:
- Remaining source coverage and next queued unit:
- Pending question, if any, without answer:
- Latest misconception or unresolved source issue:
- Exact next action:
```

## Resumption repair gate

Complete this gate before the first learner-facing response on every resumption, even when a learner question is already pending. A pending answer determines the next learning action; it does not waive record maintenance. Keep the gate instructor-side and bounded to missing or changed information, not a fresh lesson or full-book remapping.

1. Load the saved record and check source identity/version. Check every inspected in-scope item for its treatment, source-grounded rationale, locator, actual coverage, and objective or retained-item link where applicable. Check that evidence, Anki card-export identity, queued scope, the teaching-artifact registry and the pending question remain available. Reload the relevant teaching artifacts and retrieve original-source evidence using [grounding.md](grounding.md); check original-source provenance as well as local and published revisions. A missing or stale bundle must be rebuilt from source evidence or marked blocked, not silently replaced with a generic summary. For video, also check the source interval ledger, whole-source unit/dependency links, modality-specific inspection limits, and recoverable source evidence needed for the current action. Reuse unchanged source preparation rather than restarting it because a conversation resumed. A complete-looking roadmap or a rationale remembered by the tutor is not a substitute for a saved field.
2. If the record lacks a coverage map or treatment rationales, rebuild the missing fields from the relevant source portions and preserve existing valid performance evidence. Treat uncovered material as queued and unsupported treatment decisions as provisional. A new core objective does not inherit a neighboring objective's pass. Keep the pending question and its evidence state unchanged; keep any reconstruction that could reveal its solution out of the learner-facing response. Restore missing artifact links and current-unit teaching content from inspected source evidence through the grounding workflow, preserving stable IDs, prior evidence and any valid published mappings. Save/read back changed artifacts before recording their verified revisions; do not invent a published destination.
3. Save repairs to the same record and read it back to verify that each repaired field is actually present. Do not merely reconstruct missing fields in working memory or proceed directly to repeating the pending question. If nothing needs repair, no rewrite is required. If source access or saving is unavailable, record the precise blocked/provisional field where possible and provide an honest portable fallback without exposing the pending solution; do not claim a successful repair.
4. Only after this gate, invite the pending answer or continue the saved next action. Do not reteach demonstrated material, invent a learner response, mark a question answered, or reveal solutions as part of bookkeeping. With chat-only storage, repair the current conversation record and supply an answer-free resume block instead of claiming a file save.

**Complete when:** required fields are present in the saved record and repairs have been read back, or an explicit limitation and honest fallback are recorded; valid evidence, unfinished scope, and the unanswered question remain intact.

## Checkpoint and resume

1. Record actual responses in concise paraphrase and note assistance and permitted resources; update the corresponding coverage items without changing their importance to match performance. Preserve treatments, rationales, retained-item links, and any source-grounded revisions. Keep the pending question answer-free. At chapter/video consolidation, record the source-to-map audit, omissions, treatment corrections, and remaining gaps rather than only checking off existing rows. For video, audit the whole timeline including later qualifications, visual-only material, TODOs, and tests not run; an interval ledger full of extracted-file names is not evidence of actual inspection or learning. Complete when the record distinguishes inspection, treatment, exposure, and performance and preserves the untouched remainder.
2. Reconcile the current teaching cards, Flow and summary with source-grounded corrections using [grounding.md](grounding.md); verify changed artifacts and local/published revisions before saving their registry and latest grounding check. Show their neutral links and publication status at checkpoints without revealing pending answers. Reconcile covered objectives with delivered Anki card IDs and repair ready-card backlog using cards.md. Record pending reasons or reference/practice-only treatment for remaining objectives. Update assessment decisions, the card-export reference, delivery counts/counter, and the next action; preserve unresolved source issues and queued scope. Complete when another tutor can resume without reteaching passed objectives or inventing progress.
3. Save the updated record through the persistent-file mechanism, read it back, and verify the intended update using the workflow above. Always provide the record link and exact path (or persistent Library identity) at a checkpoint, not only when requested. If verification fails, identify the last verified state and provide the portable fallback before further tutoring. Complete when storage is confirmed or the learner receives the portable fallback.
4. On return, complete the resumption repair gate above before any learner-facing response. Inspect changed sections and reassess affected objectives instead of blindly applying old page mappings or grades. Remove obsolete AI review schedules from migrated records, retaining historical results. Complete when the reconciled state is saved and verified, or its limitation/fallback is explicit.
5. After the repair gate, if an answer is pending, invite it without revealing the solution. Otherwise continue the exact next learning action; conduct review only if the learner requests it. Complete when the learner has a single clear task and no silent record-repair backlog.

## Learner-requested review

When asked to review, request recall before a recap, target the requested material and unresolved errors, and give corrective feedback. Reuse cards or fresh applications as appropriate. Record only observed performance. Update card quality when errors expose ambiguous wording or missing context; leave future repetitions to the learner's Anki workflow.
