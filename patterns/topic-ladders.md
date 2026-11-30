# ladders: newest decision on top, nothing deleted

Design write-up. A reference script is not shipped yet; the check below is small enough to build in an afternoon against your own note layout.

**Incident.** An audit found 222 call notes in no index and 52 linked from nowhere. A decision taken early in one month was invisible to a talk on the same rule weeks later, because the later talk read only the notes it happened to find.

**What a ladder is.** One file per topic. Its top section says where the topic stands today. Below it, every call that touched the topic, newest first. A small table lists what used to be true and which later call overtook it.

**Supersession without deletion.** A later call overtakes an earlier one only on the point it addresses. The older note keeps its body and gains a link forward; the ladder records the change. Nothing is rewritten or removed, so the history stays auditable and the present stays obvious.

**The check (exit 1 on any finding):**
- every call note sits on at least one ladder
- every ladder entry points at a note that exists
- every supersession points forward in time, never back
- every ladder has its "where this stands today" section

A fix mode may write the forward links into each call's front matter and rebuild the index. Call bodies are never touched.

**Reading rule.** Before answering "what did we decide about X", read X's ladder, then the calls it names. Never answer from one older call.

**A new rung means the whole ladder is re-read.** When a call is added, every "where this stands today" line on that ladder is checked against it, and what it overtakes is marked.

**Measured, 1 December 2026 (one working vault):** 33 ladders, 543 of 543 calls placed, 0 findings.
