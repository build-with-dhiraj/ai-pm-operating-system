# workspace: one config, one day to move the system

Runnable reference: [tools/workspace.mjs](../tools/workspace.mjs), with [tools/workspace.config.example.json](../tools/workspace.config.example.json).

**Why.** A name, a channel list or a folder list copied into each tool turns a move to a new company into a hunt through every file. Tools read them from one config instead.

**Rule.** A tool never holds a name, a channel or a folder. It imports the loader, and the loader reads one file.

```json
{
  "company": "Example Org",
  "owner": { "name": "Pat Example", "slug": "pat-example", "timezone": "UTC" },
  "manager": { "name": "Sam Example", "slug": "sam-example" },
  "topics": ["alpha", "beta", "ops"],
  "paths": { "notes": "notes", "chat_archive": ["chat"], "skip_dirs": [".sweep", "scratch"] }
}
```

**What the loader gives a tool:** the parsed config, the notes root, and helpers: the existing folders for a config list, and every note under the topic folders with the skip list applied at any depth. A missing folder is an empty list, never a crash, because a fresh clone has no chat archive until its first sweep.

**Day-one move.** Clone the repo, edit the config, run `node tools/workspace.mjs --selftest`, run the first routine. The self-test builds a temporary tree, checks the skip list at three depths, checks that a missing notes root returns nothing, and checks that a missing config fails loudly.

**Synthetic demo organization (blueprint, not built yet).** The repo would ship a fixture company with invented people, three topics and about thirty invented notes. CI would point the loader at it and run every tool's self-test against the fixture, so a hard-coded name fails the build instead of a Monday morning. A new tool is not merged until it passes against the fixture.
