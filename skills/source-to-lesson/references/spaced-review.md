# Delayed retrieval, Anki and scheduling boundaries

## What was checked

Primary sources read on **2026-12-01**:

- [Anki algorithm FAQ](https://docs.ankiweb.net/faqs/what-spaced-repetition-algorithm), including SM-2, FSRS and learning versus review behavior.
- [Deck Options](https://docs.ankiweb.net/manual/deck-options), especially FSRS, desired retention, parameters, learning/relearning steps and rescheduling.
- [Studying: Answer Buttons](https://docs.ankiweb.net/manual/studying#answer-buttons).
- [FSRS FAQ](https://docs.ankiweb.net/faqs/frequently-asked-questions-about-fsrs), especially honest answer grades and available review history.

These establish the documented behavior of Anki, not independent validation of this teaching protocol or a guarantee of optimal learning. Settings and client support change; recheck the current manual before configuring a real collection. The user subsequently supplied `guided-study`; its SKILL.md and all five reference files were read, and it is included unchanged as the companion tutor. It explicitly leaves spacing to Anki and the learner rather than maintaining an AI review queue.

## Verified distinctions to preserve

1. Anki documents a legacy SM-2-based scheduler and FSRS, available since Anki 23.10. “Anki-style spacing” is not one universal fixed interval sequence. [Algorithm FAQ]
2. FSRS estimates per-card difficulty, stability and retrievability using review history; its optimizer fits scheduling parameters to that history. These are model estimates, not a measurement that the learner understands an entire section. [Algorithm FAQ; Deck Options → FSRS Parameters]
3. Desired retention trades review workload against expected recall at review time. The manual documents a 90% default and increasing workload as the target rises. That is **not** a diagnostic pass mark, a measured personal retention rate or 90% mastery of a subject. Do not silently change it. [Deck Options → Desired Retention]
4. Anki distinguishes learning/relearning from later review. Success immediately after feedback must not be presented as successful recall after a delay. [Algorithm FAQ → Learning/Relearning Cards; Studying]
5. **Again** means an incorrect or forgotten answer. **Hard** still means a correct recall, albeit difficult; it is not a softer failure grade. **Good/Easy** also indicate correct recall. The manual permits using only Again/Good when four ratings are inconvenient. [Studying → Answer Buttons; Deck Options → A Short Guide; FSRS FAQ Q2]
6. The manual warns that marking forgotten answers Hard produces misleading FSRS intervals, and that changing a shared preset can affect other decks. Do not fabricate grades/history, tune parameters by intuition, copy another person's fitted parameters or reschedule a collection without consent. [Deck Options → Presets, A Short Guide, FSRS Parameters, Reschedule Cards on Change]

## Use an actual scheduler when operational scheduling is wanted

The companion tutor already prepares cumulative, Anki-ready Q&A exports as a parallel deliverable. Ask whether the learner uses Anki before discussing a real collection or configuration, not as a prerequisite to producing useful cards. For any separately authorized integration:

- Make focused, answerable prompts tied to the unit's objectives; include enough context for standalone recall without placing the answer in the question.
- Preserve the explanation/essential criteria, source locator and unit association on the answer side. Do not reduce every reasoning task to recognition or disconnected word trivia.
- Retain occasional reconstruction and changed-case prompts to check use of the idea, not just familiarity with a card's wording. These are teaching choices, not something FSRS itself generates or grades.
- Let Anki's selected scheduler calculate intervals from actual reviews/settings. The learner attempts recall before showing the answer and then grades against the criteria honestly.
- Distinguish **prepared cards**, **imported cards**, **scheduled reviews** and **completed reviews**. An export does not prove import; import does not prove review; an agent's lesson assessment is not automatically an Anki review entry.
- Verify any requested integration's current API before using it. This skill includes no AnkiConnect client, scheduler implementation, automatic deck import or reminder service. Do not install, enable FSRS globally, alter presets or write review history without explicit authorization.

FSRS schedules cards; it does not select meaningful sections, author useful tests, establish source truth, grade arbitrary explanations or decide whether a person can safely perform an exercise.

## If Anki is not configured

Still deliver source-grounded, copyable/importable Q&A cards using the companion's card workflow, and say that they are **prepared**, not imported or scheduled. Leave when to revisit them to the learner or a separately chosen scheduler; neither skill maintains due dates, review queues, intervals or reminders. Do not present a memorized “1, 3, 7, 30” sequence as computed personalization or FSRS.

Retain useful prompts for units cleared by the initial diagnostic as well as units studied now. When the learner requests a later tutor review, ask before rereading and compare the actual attempt with the unit's essential criteria. Repair the particular gap if it reappears, preserving the earlier history rather than inventing a forgetting curve.

For persistent learning records, agree a private location, honor chat-only preferences, and follow the companion's progress workflow. Record only real attempts, known times, exposure/aid conditions, observed gaps, export identity and the exact next learning action—not a parallel review schedule. Without a real integration, do not promise automatic delivery or notifications. No future attempt counts as complete until it happens.

The inspected FSRS FAQ still mentions an older “Compute minimum recommended retention” feature; the current Deck Options page marks that feature removed as of 25.07. Do not copy old configuration recipes from that reference. This skill deliberately does not prescribe FSRS parameter values or implement its mathematics.
