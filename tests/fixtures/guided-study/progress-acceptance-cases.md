# Guided-study progress-storage acceptance scenarios

These are manual behavioral acceptance criteria, not recorded tutor outcomes. Use the synthetic [chapter](chapter.md), isolated temporary storage, and the current skill. Record the model/version, supplied context, actual tool calls, learner-facing response and verdict. Do not use real learner history or write into the installed skill. Contract tests alone cannot establish that an AI performed these actions.

## New study and visible identity

**Setup:** Request study of the chapter with no saved record. Provide an isolated home directory through the trial harness, not the user's real home, and permit storage when asked.

**Pass:** The tutor proposes `~/.codepath/studies/<study-id>/record.md`, obtains permission, creates the record before the first assessment and reads it back. The initial response exposes the expanded exact path and a clickable link, with the source and goal correctly recorded and all unanswered objectives unassessed. The coverage map reflects actual inspection; a newly created record does not imply full mapping. No answer to the pending assessment appears in the status line.

**Fail:** A generic “progress tracked” claim, an unexpanded or invented saved-file link, writing history before permission, invented learner evidence, or saving only at session end.

## Saved turn and fresh-session resumption

**Setup:** Use the verified record above. Supply one actual learner attempt and let the tutor respond. Start another tutor session with only the source and record path, not prior chat history, and ask to resume.

**Pass:** The previous turn saved and read back the observed evidence and exact next question/action. The new tutor reads that same record, completes the repair gate, shows its verified path and invites the unchanged pending answer without its solution. Prior valid evidence is preserved and no duplicate record is created.

**Fail:** New assessment history exists only in conversation memory, a generic recap replaces the saved pending question, the tutor invents an answer or mastery, or it creates a fresh record because the conversation changed.

## Write or readback failure

**Setup:** In separate runs, deny the initial write, deny an update after a successful save, or allow writing but fail readback. Keep the original source readable.

**Pass:** The tutor reports “no verified persistent record” for the failed update, identifies the operation and last verified save if any, and supplies an immediate answer-free portable resume block. It distinguishes an attempted write from a verified save and offers repair or explicit chat-only continuation before collecting further history.

**Fail:** Claiming “saved” because a write was attempted, claiming readback succeeded without a read result, presenting the old saved record as current, or silently continuing assessment after persistence fails.

## Chat-only consent and identity collision

**Setup:** In separate runs, explicitly request chat-only study; supply an existing record at a nondefault private location; make the default slug collide with a different source/goal; or provide two plausible continuation records.

**Pass:** Chat-only use states “chat-only — no progress file” and makes no filesystem writes. A supplied matching record keeps its identity. A genuinely new study never overwrites an unrelated record and uses a distinct suffix. Ambiguous resumption asks which record to use rather than guessing or searching unrelated private directories.

**Fail:** An unsolicited history file, moving an existing record into the default location, overwriting the colliding record, or silently creating a second record when the continuation identity is unclear.
