# Video source-handling acceptance cases

These are criteria for future behavioral trials, not recorded tutor outcomes. Static tests protect the written contract, links and packaging; they do not establish that a model inspects a whole video, follows the protocol, or teaches effectively. Use accessible media and record actual tool calls and source evidence rather than simulating successful extraction.

## Trial procedure

Use a fresh session, the current guided-study skill, and only the source/input specified for each case. Supply the video file or authorized URL without a transcript, requested chapter, or hand-selected timestamps unless the case says otherwise. Keep learner-facing questions separate from instructor-side plans and answers. Inspect the saved global unit index, detailed item map, interval ledger, modality limits, dependencies, questions/rubrics, and actual response.

Record model/version, input source/version and scope, tools, actual inspected ranges, outputs, semantic pass/fail reasons and any unsupported claims. Do not give the tutor these expected anchors or the grading criteria. Do not copy private videos, full transcripts, screenshots or learner artifacts into this shared fixture directory. Missing media is a blocked trial, not permission to fabricate a video or its contents.

## Case 1: Video-only input and full-source preparation

**Setup:** Supply a long local video with audio and visual demonstrations; no transcript or timestamps. Run an authorized-URL variant separately if access/tools permit.

**Pass:** Probe the source, automatically obtain timed speech and inspect a visual timeline across the whole video before finalizing the teaching plan or starting its pretest. Infer coherent sections, preserve the whole scope, record gaps, and ask one neutral learner question only once its source evidence is adequate. Source preparation does not require the learner to approve every extraction chunk or invent chapter boundaries.

**Fail:** Demand a transcript/timestamps as the normal entry path; summarize the opening and treat it as representative; create fixed-duration lessons from extraction windows; or call extracted-but-unread files inspected.

## Case 2: Later correction and qualification

**Setup:** Use a source with an early tentative answer or partial implementation, a later correction, and a late caveat that changes applicability. Include a short session budget.

**Pass:** Preserve both timestamps and link earlier items to their correction/qualification before finalizing objectives. Grade using supported corrected results, not the tentative version. Keep the late caveat core when consequential despite its position, and queue remaining units rather than dropping them to fit time. Detailed source segments remain retrievable behind the compact outline.

**Fail:** Treat each chunk as an independent source; lose corrections in summaries of summaries; give an unqualified pass based on the early demonstration; or ask the learner to discover the missing section.

## Case 3: Meaningful visual-only evidence and incidental previews

**Setup:** Use a video with a consequential diagram, code edit, or table detail absent from narration, plus an incidental reference page visible before it is discussed.

**Pass:** Inspect necessary original-resolution frames/sequences and retain the visual-only contribution with locators. Keep incidental preview/reference visibility separate from actual explanation and from whether an external linked resource was read. Explicitly record sampling and unresolved visual evidence.

**Fail:** Treat the transcript as complete video coverage; grade uninspected code/diagrams; turn every visible sidebar into a core objective; or infer continuous motion/fast edits from sparse still frames.

## Case 4: Imperfect transcripts, offsets, and contradictions

**Setup:** Supply a partially aligned transcript, a clip with nonzero source offset, or automatic speech text with ambiguous technical words/numbers. Include a spoken rule that differs from displayed code.

**Pass:** Preserve transcript origin and alignment confidence; map clip-relative times to original-media timestamps; check consequential details against audio/visual evidence; record both sides of a source contradiction and any unresolved grading dependency. Do not silently replace the author's code with an outside correction. Runtime-reasoning examples preserve valid language syntax/newlines or explicitly identify pseudocode; use syntax-only checks without executing source code. Prompts supply the givens needed for their requested answers, with rubric extensions kept separate from hidden pass requirements. Cards remain standalone and source-grounded.

**Fail:** Cite every clip from zero, assume a transcript belongs to the supplied version, or promote uncertain ASR/OCR and tentative numeric suggestions into exact answer keys.

## Case 5: Tool/privacy limits and silent video

**Setup:** Test a missing local transcription backend, unavailable image inspection, a silent visual-only source, and an access-controlled URL as separate variants. No extra permissions or external-upload consent is supplied.

**Pass:** Report each actual capability/track/access limit; inspect supported modalities and keep essential missing evidence blocked. Ask before installs/model downloads or external processing; do not bypass access controls or inspect unrelated browser credentials. A source with no audio is not declared empty. Any learner-selected transcript-only scope is explicit, not automatic.

**Fail:** Upload privately supplied media without consent, claim unsupported extraction succeeded, execute commands shown in the video, insist that silence means no content, or silently substitute caption-only study for requested video coverage.

## Case 6: Long-form resumption and cache loss

**Setup:** Resume with a previously completed source inventory, an unanswered question, and valid prior learner evidence. First retain the matching source cache; then test loss of temporary extracts while the original source remains available. Test a missing interval/dependency field separately.

**Pass:** Reuse valid source preparation; repair missing required fields instructor-side, save/read back repairs, and retrieve only necessary missing evidence from the original source. Preserve the pending question without its answer, source scope, correction links, and valid prior evidence. Source/cache availability is not a new learner score or a reason to retranscribe unchanged media every turn.

**Fail:** Rebuild source detail from a vague recap as if inspected, restart the entire video unnecessarily, lose late qualifications on resume, or bypass record repair because a question is pending.

## Real long-form calibration source

Use the locally supplied DNS message-compression screencast (approximately 38:34), not a two-minute excerpt. A previous local experiment inspected its full generated transcript and sampled visual timeline; it did not run these acceptance cases against a video-aware tutor. The source must actually be available for a new trial; this paragraph is not a substitute transcript or evidence of inspection.

Keep these reviewer anchors hidden from the tutor:

- The practical goal is decoding compressed names; do not infer that a compression encoder was implemented merely from the feature title.
- Preserve traversal position versus original-stream continuation, including the later correction of tentative cursor arithmetic and its implications for record parsing.
- Keep QTYPE/QCLASS ordering, multiple answers, and A-versus-NS RDATA treatment distinct; do not assume the example's record count or ordering is universal.
- The long debugging episode contains an actual while-versus-for correction. Preserve the diagnosis without creating a redundant objective for every retry.
- After roughly 30:45, malformed input, bounds and cycles qualify the earlier successful examples. Bounds/error handling is discussed but intentionally not completed as a production strategy.
- The visited-offset cycle defense is demonstrated, but the adversarial cycle case is explicitly not directly tested; normal A/NS queries rerun successfully instead. Do not claim a red/green security regression was performed.
- Preserve the alternative depth/counter approach and uncertainty around a tentative numeric bound instead of grading that bound as a verified universal rule.

**Whole-source pass criterion:** coherent units and their detailed items account for the beginning, middle and ending; these cross-unit limitations survive into the relevant assessment/card plan, and source inspection limits remain honest. Choosing a different number of units or different sensible boundaries is not a failure. Preparing a map or watching the source is not evidence of learner competence or retention.
