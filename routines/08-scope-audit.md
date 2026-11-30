# Routine 8: scope audit (weekday evenings, after the ledger)

**Job:** keep coverage honest. For every surface the system claims to watch, list what exists in the world, list what the notes hold, and report the difference.

**Incident.** On 25 September 2026 the ledger said a surface class was covered while 19 of 131 meeting-note docs sat in no note. Coverage had hung off calendar attachments, and nothing compared what exists with what we hold.

**Design.**
1. Each surface class has an enumerator: meeting-note docs, files under registered folders, chat channels, tracker issues and their epics, voice recordings.
2. An item whose id appears nowhere in the notes is marked uningested. A class that cannot be listed is marked unenumerable, and that counts as a breach, never as OK.
3. A container seen for the first time (a folder, a channel, an epic, a recorder) is written to a discovered list. It must then be registered or ignored with a written reason. An unclassified container fails the gate.
4. Discovery only adds. It never removes a registry entry and never advances a read cursor, so the next morning's routine is the first consumer.
5. Counts typed into prompts rot. Prompts point at the live registry instead.

**Covered means** the world minus the notes is empty. Pulling the surface once is not coverage.
