# Study handoff: reuse guided-study

The sibling [guided-study](../../guided-study/SKILL.md) package was originally supplied by the user and is maintained here. It owns the diagnostic-first tutorial, coverage accounting, targeted teaching, visible progress/resumption, linked teaching-artifact retrieval and incremental Anki exports. Read it and its references rather than maintaining a competing tutor here. When it calls this skill's Prepare path to build teaching materials, return the source-linked artifacts to its progress registry; do not recursively invoke the Study handoff.

## Responsibility split

| Component            | Responsibility                                                                                                                                                                                                      |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| source-to-lesson     | Inspect sources, model the subject, prepare meaningful units, first-time-reader Overviews, useful test criteria/prompts, human-readable teaching scripts/Flow and faithful movement media                           |
| guided-study         | Conduct the live tutorial, wait for actual answers, decide which assessed objectives can bypass instruction, teach gaps, check fresh applications, preserve coverage/progress, build/reload the teaching-artifact bundle using the Prepare path and deliver cumulative Anki Q&A cards |
| codepath             | Publish and verify the source-linked teaching materials when requested; not a student grading engine or spaced-repetition scheduler                                                                                 |
| Anki and the learner | Own review intervals, due dates, review queues and reminders; neither authoring nor tutoring skill maintains a parallel schedule                                                                                    |

These roles are related, not interchangeable. A Codepath card explains a teaching step; an Anki card asks for retrieval with a checkable answer. A prepared lesson, a source-binding pass and an exported deck are not evidence of an actual learner attempt or long-term retention.

## What to read for a live session

Follow the companion's own reference-reading contract:

- [Sources and coverage](../../guided-study/references/sources.md) when mapping/opening a source.
- [Assessment](../../guided-study/references/assessment.md) before pretesting, skipping instruction or evaluating a unit.
- [Anki cards](../../guided-study/references/cards.md) at start/resumption and when preparing/delivering cards.
- [Progress](../../guided-study/references/progress.md) at session start, when saving or resuming; agree a suitable private artifact location, expose the verified record identity, honor chat-only preferences, and keep learner files outside installed/shared skills.
- [Grounding](../../guided-study/references/grounding.md) at startup/resumption and before teaching or grading; build the current unit's teaching cards, Flow and summary, register their real identities/revisions and original-source provenance, and reload them with the actual learner history and supporting source evidence.
- [Evidence](../../guided-study/references/evidence.md) when explaining research or changing the protocol; do not turn ordinary coaching into a research lecture. Its supplied paper summaries were read as design rationale, not independently reverified during this packaging task.

The original resource remains the source of truth. The linked teaching bundle is required by default, with authorized Codepath publication when available and explicitly labeled local drafts otherwise; preserve explicit chat-only or lighter-workflow choices and their limits. A prepared unit map/lesson can assist the tutor, but a text-storage carrier or a broad Overview is not proof that all source content has been inspected. Preserve the whole requested scope separately from today's portion, with unread/untested items queued rather than silently dropped.

## Desired learner experience

1. Choose a meaningful section and attempt a useful test before being shown the explanation, solution, hint or card back.
2. Accept correct unaided reasoning/application as grounds to skip the assessed instruction for now; leave untested objectives queued.
3. When the attempt exposes a gap, teach that part or assign the relevant passage, then ask for closed-source retrieval and a fresh application.
4. Capture useful, source-grounded Anki cards incrementally after feedback settles the answer; do not wait for a mastery designation. Include meaningful objectives passed on pretest too, while honoring requested omissions.
5. Deliver the cumulative export and preserve the actual resume point at the companion's checkpoints. Its five-substantive-response delivery safeguard is not a question limit, card quota or research-derived spacing interval.
6. Leave later spacing to Anki/the learner. Conduct a later tutor review when requested, asking for recall before a recap; label observed later performance separately from immediate correction.

The learner can request explanation first, a whole test/worksheet or a chat-only session. Honor that preference and accurately label which later attempts were exposed/aided rather than claiming a cold diagnostic. Never invent an answer or continue as though a question was answered.

## Preparation must not spoil the diagnostic

An author may need a complete Overview and instructor criteria in advance. A learner entering Study mode must not automatically receive those artifacts first. Show a neutral goal and the next unanswered prompt, then stop and wait. Do not auto-open Codepath's lesson Overview or show instructional GIFs before the diagnostic unless the learner requests them.

This is not a secure examination system: instructor artifacts may be accessible. Record known exposure honestly and use a suitable fresh task when needed. Neither a diagnostic pass nor card creation proves permanent mastery, physical technique or individual suitability.

The approved Learning script demonstrates a useful post-study recall/check/repair loop. It begins with reading because that was the earlier illustration; the requested study workflow now places the diagnostic gate before any needed reading. Do not copy the old entry point as the complete new protocol.
