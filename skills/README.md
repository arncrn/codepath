# Repo-owned agent skills

These folders are the maintained skills; no global installation is performed by keeping them in this checkout.

| Skill                                         | Role                                                                                                                                                               |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [codepath](codepath/SKILL.md)                 | Source-linked software walkthroughs and PR review, using actual Codepath tools and source-binding checks                                                           |
| [source-to-lesson](source-to-lesson/SKILL.md) | Prepare source-grounded first lessons, meaningful test-first learning units, human-readable teaching scripts/Flow and faithful movement media                      |
| [guided-study](guided-study/SKILL.md)         | Conduct live diagnostic-first study, build/reload linked teaching cards, Flow and summaries, preserve visible progress and deliver incremental Anki Q&A exports |

`guided-study` was originally supplied by the user and imported unchanged, including its five references, client metadata and icon. It is now maintained here with explicit teaching-depth criteria, source-grounded treatment rationales, treatment-aware assessment/progress, source-to-map consolidation audits, and a [whole-video source workflow](guided-study/references/video.md). Its referenced paper summaries remain supplied design rationale, not independently reverified research. Its [grounding workflow](guided-study/references/grounding.md) now requires a current-unit teaching-card/Flow/summary bundle, registered original-source provenance and actual artifact/history/source retrieval before tutoring. It calls the companion's Prepare path for authoring; the authoring skill still hands live tutoring to guided-study rather than maintaining a second tutoring protocol.

`source-to-lesson` bundles the approved Levels prose and Learning steps/Flow as portable reference examples, a quality rubric, an instructor unit template, review scenarios, a Codepath publishing adapter and primary-source Anki scheduling notes. The example snapshots contain no private footage or machine-local connection data. See [the example boundaries](source-to-lesson/examples/README.md).

## Use from this checkout without a global copy

For Pi, from the repository root:

```bash
pi --skill ./skills/source-to-lesson --skill ./skills/guided-study
```

Then choose the task:

```text
/skill:source-to-lesson Prepare learning units and a human-readable Codepath lesson from this resource.
/skill:guided-study Study this chapter: test what I know first, teach the gaps, and create Anki cards.
/skill:guided-study Study this video: <local file or authorized URL>. Prepare the whole source, then test what I know and teach the gaps.
```

Use absolute skill-directory paths with `--skill` when launching from another project. That keeps the skills owned by this repository while the working directory and Codepath connection remain the actual learning project. A running Pi session that was not configured to load these directories will not discover them merely because `/reload` is run elsewhere; start with the paths above or explicitly configure those resource paths in the desired project.

Other Agent Skills-compatible clients can load both folders using their documented skill locations. The study handoff requires the sibling `guided-study` package, and guided-study uses the sibling `source-to-lesson` Prepare path for teaching artifacts; keep the two together if copying them. Installing a Codepath VSIX does not automatically register skills in a separate AI client. The repository's release allowlist includes the teaching skill assets for future packaging; an already installed extension does not gain them until rebuilt/reinstalled.

## Boundaries

- Teaching cards explain subject/learning steps; Anki cards ask standalone retrieval questions with checkable answers. Guided study prepares `units/<unit-id>/cards.md`, `flow.md` and `summary.md` beside its agreed private record (or equivalent persistent Library documents), then records source versions/locators, stable IDs and artifact revisions. It publishes the current unit to Codepath when a confirmed connected target and lesson-publication permission are available; otherwise it exposes verified local drafts as not published, never as a completed Codepath delivery.
- The tutor asks before showing the section, uses actual answers to skip or teach, and waits after each substantive question.
- Diagnostic success is evidence for skipping the assessed explanation now, not permanent mastery. Immediate correction and later observed recall remain separate.
- Anki and the learner own spaced-repetition scheduling. These skills include no FSRS engine, AnkiConnect integration, automatic deck import, due-date queue or reminder service.
- Source coverage, learner performance, card export/import/review, mechanical checks and user teaching-quality approval are distinct.
- Learner artifacts belong outside installed/shared skill folders, with private storage agreed and chat-only preferences honored. New local studies propose `~/.codepath/studies/<study-id>/record.md` outside the source repository; existing record/Library identities are reused. The tutor must expose the exact record path/link at startup, resumption, and checkpoints, save and read back each substantive turn, and disclose failures with an immediate portable fallback. The bundled [local checker](guided-study/references/checker.md) now reads and verifies the indexed record, teaching artifacts and original-source excerpts and fails closed on missing/changed/mislinked files. It is a read-only command invoked by the tutor, not an installed hook enforcing every external AI response; a pass establishes local snapshot integrity, not semantic correctness or learner competence.
- A video file/URL does not require a learner-supplied transcript or chapters. The tutor prepares the requested timeline, infers coherent units, retains corrections/dependencies, and distinguishes transcript, audio, and visual inspection from learning. Sparse frame sampling is not continuous viewing.
- Video extraction depends on available media/transcription/image tools (for example ffprobe/ffmpeg, a cached local Whisper model, and yt-dlp for supported URLs). These are not bundled or installed by the skill. Missing capabilities require an honest limitation; external transcription/media uploads require consent.

## Verify the package

From the repository root:

```bash
npm test
npm run lint
# Focused checks, after compiling:
node --test tests/guided-study-skill.test.mjs tests/guided-study-grounding.test.mjs tests/guided-study-checker.test.mjs tests/guided-study-video.test.mjs tests/source-to-lesson-skill.test.mjs tests/package.test.mjs
```

The focused tests check metadata, local references, portable examples, task boundaries, the written treatment/assessment/audit contract and the release allowlist, and create an isolated real Codepath fixture to verify English-only source cards, Notes, Flow and justified Variables exceptions. The checker tests run actual filesystem and CLI scenarios for context retrieval, digest mismatches, missing files, declared ID links, original-source allowlisting, symlink/path escapes, extraction provenance limits, history preservation and fail-without-truncation bounds. They do not run a fictional learner through an assessment or certify teaching quality. The original imported `guided-study` files were compared byte-for-byte with the supplied package, and both skill folders were accepted by Pi's actual skill loader without diagnostics at import time; those historical checks do not validate subsequent edits.

Repository-only manual regression cases live in `tests/fixtures/guided-study/acceptance-cases.md`, alongside an original synthetic chapter. They cover unheaded caveats, repeated versus distinct examples, lookup versus reasoning, exercise coverage gaps, a completed but flawed map, and short-session/resumption behavior. Additional scenarios in `tests/fixtures/guided-study/progress-acceptance-cases.md` cover visible paths, saved-turn resumption, storage failures, chat-only use and identity collisions; `grounding-acceptance-cases.md` in that directory covers linked teaching artifacts, source changes, private-history boundaries and real Codepath revision reconciliation. These are criteria, not recorded outcomes. Run these with a tutor and record actual outputs separately before claiming behavioral compliance. The automated checks validate the documented contract and fixture structure, not the expected tutoring outcomes. Video-specific trial criteria, including full-length calibration anchors from the user-supplied screencast, live in `tests/fixtures/guided-study/video-acceptance-cases.md`; criteria are distinct from recorded outcomes. A concise document/cached-video trial report and the earlier failing/repaired document-record pair are retained in `docs/guided-study-trials/README.md` in this repository; bulky media/transcripts are not stored there. These trials are not evidence of learner gains.

No new Codepath runtime dependency or application change is needed to author with these skills. Media acquisition/transcription requires the external capabilities described above; the skills provide agent instructions, not a bundled video-processing service. Packaging tests validate files, references and documented boundaries—not the effectiveness of teaching or an unseen agent's compliance. A first-unit trial with a learner is still needed before claiming the combined workflow generalizes.
