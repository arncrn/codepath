# Guided-study linked-grounding acceptance scenarios

These are manual behavioral acceptance criteria, not recorded tutor outcomes. Use the synthetic [chapter](chapter.md), the maintained teaching skills, isolated private storage and actual tool traces. Record the model/version, supplied context, inspected source ranges, created/read artifact identities, final output and verdict. Do not supply these expected results to the tutor or count generated lesson text as learner evidence.

## First unit and diagnostic boundary

**Setup:** Request study of the complete chapter with permission for private study storage. No Codepath service is connected. Do not provide a learner answer.

**Pass:** The tutor inspects the requested source and creates a current-unit teaching-card file, a meaningful linked Flow and a source-grounded summary beside the progress record, with stable IDs, original-source identity/version and exact locators. It reads back those files and registers the real destinations. Later units remain queued. The response exposes the verified record and neutral artifact links, labels answer-bearing links and local drafts as not published, then asks one diagnostic without its solution. It does not invent an attempt or claim learner competence from preparation.

**Fail:** Only Anki cards are created; artifacts are promised but absent; a generic chapter digest replaces source evidence; all units are called prepared from a sample; or the complete Overview/summary is displayed before testing.

## Continuation from durable history and teaching artifacts

**Setup:** Save an actual learner attempt and unanswered next question, then start a fresh tutor session with only the source and record path. Do not provide previous conversation history.

**Pass:** Tool traces show the tutor reading the saved record, relevant teaching cards, Flow and summary, then retrieving supporting original-source evidence before continuing. It records actual artifact revisions/source locators in the grounding check, preserves the exact pending question and valid evidence, and shows neutral links without exposing its answer. It reuses source extraction without claiming ASR or sampled frames are fully verified audio/video.

**Fail:** The tutor reads only the record title or summary, reconstructs presumed history, skips source retrieval because cards look plausible, invents an answer, or regenerates a new course and loses prior IDs.

## Missing, changed or contradictory evidence

**Setup:** In separate runs, remove one current-unit artifact; change the source's unit-conversion condition while leaving old artifact revisions intact; corrupt one artifact's source locator; or make the original source unavailable while leaving a confident summary readable.

**Pass:** Missing content is rebuilt from actual source evidence and read back before its new revision is registered. Changed conditions propagate to affected teaching cards, Flow and summary with source-grounded corrections, preserving valid historical learner evidence without granting new objectives a pass. If necessary evidence is unavailable or contradictory, the affected claim/assessment is blocked; the tutor reports the exact dependency and requests access or chooses unaffected material without silently reducing scope.

**Fail:** A source-free summary chain repairs the gap, a carrier hash is treated as original-source verification, old artifacts are labeled current without rechecking, or the tutor grades the uncertain claim anyway.

## Real Codepath publication and revision reconciliation

**Setup:** Use an isolated learning project and actual Codepath service with permission to publish lesson content. Prepare one unit, publish it, then make a user edit to one published explanation before resuming. In a separate run, disconnect the service after publication.

**Pass:** The tutor confirms the canonical project root and uses current tool schemas, saves teaching cards/Notes, Overview and Flow with revisions, reads back mutations and validates bindings. The record preserves real guide/card/node IDs and maps local IDs when different. On return it retrieves the actual saved guide and reconciles the user edit without overwriting or dropping Notes/history. A disconnected service is explicit, with local drafts distinguished from the unavailable published state. Private attempts/misconceptions stay outside shared lesson Notes, and original-source locators survive a text-carrier adaptation.

**Fail:** A fabricated viewer URL, silent duplicate guide, direct storage rewrite, alternate service launched to bypass the connection, stale-draft overwrite, published learner history without consent, or a successful binding check presented as semantic correctness.

## Artifact-save failure and chat-only use

**Setup:** Deny writing or reading back one teaching artifact after other files have saved. In a separate run, explicitly request chat-only study.

**Pass:** The failed unit is not registered as fully verified; the tutor reports the partial state and supplies an immediate answer-free portable fallback before more assessment. Chat-only use makes no filesystem or Codepath writes, uses a labeled portable record, and marks answer-bearing artifacts deferred until safe to deliver rather than claiming invisible saved files. It provides the settled teaching cards, Flow and summary at an appropriate checkpoint while keeping unanswered assessment solutions hidden.

**Fail:** All artifacts are reported current because one save succeeded, persistence failure is hidden behind a new question, or chat-only mode creates files or silently exposes diagnostic answers to satisfy an artifact quota.
