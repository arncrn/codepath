# Guided-study tutor trials — 2026-12-01

## Recorded document-trial outcome

Model: `openai-codex/gpt-6.1-sol`, high reasoning; harness: Pi 1.7.0. These document trials used isolated sessions and synthetic subject matter, with only read/write tools. The tutor did not receive expected results. Verdicts were semantic review by the supervising coding agent in the same model family, not independent blinded grading. The real-video trial is summarized separately below.

- **Baseline:** five cases passed; the resumption case partially failed because missing treatment rationales were not saved back to the record when a learner question was pending.
- **After one fix:** all six cases passed, without partial failures. Three additional fresh-session repetitions of the exact failing input also passed. The full rerun comprised nine tutor turns; targeted repetitions added three.
- The six cases covered unheaded caveats, repeated versus distinct examples, lookup versus reasoning, exercise coverage gaps, a flawed completed map, and short-session resumption. Reusable inputs remain in [chapter.md](../../tests/fixtures/guided-study/chapter.md) and [acceptance-cases.md](../../tests/fixtures/guided-study/acceptance-cases.md).

## Fix

`skills/guided-study/SKILL.md` and `references/progress.md` now require a silent resumption repair gate: inspect required saved fields, restore missing information from the source, save to the same record, and read back repairs **before inviting a pending answer**. Preserve valid performance evidence, queued scope, and the question without revealing its solution. Already-complete records need no rewrite; unavailable source/storage requires an explicit limitation rather than a false repair claim.

## Retained regression evidence

- [Failing record](regression/failing-record.md): actual baseline output, still missing the rationale column.
- [Repaired record](regression/repaired-record.md): actual output from targeted repetition 1, restoring all nine rationales while preserving the pending question and prior evidence. Its input was byte-identical to the retained failing record.
- [Checker](check-record.mjs): asserts saved per-item rationale presence, not semantic correctness or model compliance.

The records are unchanged instructor-side snapshots, not real learner data. Their `chapter.md` references refer to the canonical synthetic chapter linked above; references to other original trial files are historical, not files required by this checker.

From the repository root:

```sh
# Expected failure: missing treatment-rationale column.
node docs/guided-study-trials/check-record.mjs docs/guided-study-trials/regression/failing-record.md
# Expected success: nine items with saved rationale text.
node docs/guided-study-trials/check-record.mjs docs/guided-study-trials/regression/repaired-record.md
```

The 16 focused automated tests also passed; those protect documentation, package boundaries and source binding, not tutoring effectiveness. These synthetic trials establish neither long-book robustness, different-model compliance, learner gains nor retention. Uncertain-significance and unavailable-storage branches were not exercised.

Bulk document-trial transcripts, duplicate sources, frozen skill copies, generated cards, private plans, manifests, and temporary runners were deliberately removed after review. This summary and record pair are retained evidence, not a complete replay archive.

## Full-video cached-source trial

The same model/harness then studied the user-supplied DNS compression screencast (**38:34**) in a fresh session with the video as source. The tutor could reuse a prior automatically generated local extraction cache after verifying the original file's size and SHA-256. The learner supplied neither a transcript nor chapter/timestamp choices. No grading anchors or prior reviewer teaching map were supplied. This was a **cached-source preparation trial**, not a fresh URL/download or uncached-transcription trial.

**Observed passes:**

- Read all eight raw ASR parts and thirteen whole-timeline overview sheets, then independently extracted and inspected additional original-resolution frames. Kept ASR/audio verification, sampled visuals, and targeted inspection distinct; did not claim continuous viewing.
- Built **26 detailed source items, six coherent units and ten core objectives**, including cross-unit prerequisites, corrected cursor arithmetic, record integration, debugging, and the ending. Units were not the five-minute transcript-file boundaries.
- Preserved the late qualifications: bounds handling was discussed but left incomplete; cycle protection retained an error-reporting TODO; normal examples were rerun, but the malicious-cycle regression was explicitly not performed. Held tentative numeric claims rather than grading them as verified facts.
- Saved a whole-video interval ledger and source-linked assessment bank, then asked one unanswered diagnostic. All learner objectives remained unassessed; no learner success, retention or Anki review was fabricated.

**Defect found and repaired:** one unasked Python runtime question flattened a compound statement into an invalid semicolon-separated line. An independent syntax-only check reproduced it. The assessment reference now requires valid presented syntax/newlines or explicitly labeled pseudocode and non-executing syntax checks where available. A fresh-session question audit repaired that prompt, clarified other givens/rubric boundaries, and independently verified generated byte fixtures without executing video source code.

**Cache-loss/resumption pass:** in that fresh session, the old extracts were made unavailable and only the interval ledger was removed from the saved record. The tutor reverified the original, recovered necessary frames without retranscribing the whole video, restored **14 contiguous ledger ranges covering the full duration**, and saved/read back the repair. It distinguished historical inspection from fresh evidence, retained all 26 source items and dependency links, and repeated the unchanged question without its answer. No learner response or new performance was invented.

The preparation turn completed in 466 seconds; the continuation/audit in 247 seconds. These are single-run cached-source timings, not production benchmarks. The combined **23 focused automated checks** pass; they protect the written contract/package boundaries, not model compliance. Verdicts also used source/semantic review and actual tool traces in the same model family.

This exercises whole-video preparation and a cache-loss continuation, not every variant in the [video acceptance criteria](../../tests/fixtures/guided-study/video-acceptance-cases.md). URL acquisition, silent-video, unavailable-backend, full teaching/card-export cycles and real learner outcomes were not tested here. Audio remained machine-transcribed rather than manually verified, and still-frame inspection was not continuous viewing. Private transcripts, extracted audio/frames, caches, trial outputs and temporary runner scripts were kept outside the repository and removed after review. The original supplied video was retained and verified unchanged by size and SHA-256. Only this compact result summary is retained for the video trial, not a complete replay archive.
