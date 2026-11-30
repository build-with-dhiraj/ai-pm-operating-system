# owed: commitments get a home

Design write-up. A reference script is not shipped yet; the register is one JSON file and two checks.

**Incident.** Someone asked which meetings were still to be set. The answer missed a short call that a standup had concluded was needed before a design could be built. The notes held that fact in prose in three places. Coverage checks proved every call had been read and placed; none proved that the actions inside had been extracted.

**The register.** One JSON file of items, rendered to a readable page. Each item has a kind (meeting, design, ticket, tracker, reply, decision, change), a topic, who is waiting on whom, the source quote, and the surface where it closes: the calendar for a meeting, the tracker for a ticket, the mailbox for a reply, the sheet for a tracker row.

**Closing needs evidence from the closing surface.** A probe records what was read there and when. A close refuses to run without evidence text. A decided product change closes only when a ticket key is in the evidence. A notes file saying "done" is a lead, never the probe.

**Two backstops, because model extraction misses things:**
- A lint scans recent call notes for phrases that usually mean something is owed (a short call, an approval awaited, a follow-up to schedule). A hit with no register item is a finding. Each hit prints a five-sentence window, three before the hit and two after, so the reader sees the actor.
- A note check fails any new call note without an Owed section that lists item ids or says none.

**Answering "what is open".** Start from the register, run both backstops, then extract from anything newer than the register. A list that omits an open item fails the omission gate.

**Scope.** The whole job, never the topic of the tool that happens to be running.
