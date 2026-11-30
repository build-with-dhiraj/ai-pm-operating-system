# Routine 7: meditate (nightly, 21:30)

**Job:** consolidate the notes the way sleep consolidates memory: connect what is new to what is old, bring each topic's "where it stands today" up to date, mark what was overtaken, repair what is broken. Then prove it did no harm.

**Incident.** Found on 15 August 2026: every earlier run of the retrieval check had scored against 8,718 bulk notes it claimed to exclude, because the include rule came before the exclude rule and the copy tool takes the first match. Those scores meant nothing until the order was fixed. Lesson: a gate is only as honest as the corpus it reads, so the gate gets its own known-bad input.

**Design.**
1. Measure first: note count, link count, orphans, dead ends, walled gardens, retrieval score on a frozen question set. Write the numbers down before anything changes.
2. Make mechanical repairs through a journal. Every write records the file, the reason and a before copy, and refuses if the file changed since it was read.
3. Build the work queue: stale paragraphs, calls not yet placed on a ladder, decisions that disagree with their ladder, notes that probably belong together.
4. Let the model reflect and integrate. Raw call bodies are never edited; only links and summaries move.
5. Measure again. If the retrieval score on the frozen set dropped, the run exits with an error, prints the levers it applied, and each lever can be reverted from its before copies alone.

**Authority order when two notes disagree:** the newest decision-bearing source wins, but only on the point it addresses. An older note still governs whatever the newer one does not touch.

**Frozen means frozen.** The question set carries a checksum. The scorer refuses to run if the file changed, so a score cannot rise because the questions got easier.

**Measured, 1 December 2026 (working notes only, 42 frozen questions, target 0.85):**

| Retrieval backend | Recall@10 | Questions found | Found at rank 1 |
|---|---|---|---|
| Structured: heading-section BM25F, supersession filter, one-hop link fusion | 0.9524 | 40 of 42 | 27 |
| Naive: whole-note BM25 | 0.8571 | 36 of 42 | 14 |

The naive reading on 29 November was 0.8125, under the target; it was 0.8571 on 1 December. The same day's graph snapshot read 12,028 working notes, 42,323 links and 90 orphans. The score moves; it is a dated reading, not a constant. The structured backend ships in the sibling `obsidian-pkm-skills` repo as `obsidian-brain-eval score --backend structured`.
