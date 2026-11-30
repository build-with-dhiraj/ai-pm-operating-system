#!/usr/bin/env node
// workspace: one config names the company, the owner and the folders. No tool holds them.
//
// Why. A name, a channel list or a folder list copied into each tool turns a move to a new
// company into a hunt through every file. A tool imports this loader; the loader reads one file.
//
//   import { loadWorkspace } from "./workspace.mjs";
//   const ws = loadWorkspace();            // WORKSPACE_CONFIG, else ./workspace.config.json
//   for (const note of ws.listNotes()) ...  // every .md under the topic folders, skip list applied
//
// A missing folder is an empty list, never a crash: a fresh clone has no chat archive until
// the first sweep.
//
//   node tools/workspace.mjs [config.json]   print what the config resolves to
//   node tools/workspace.mjs --selftest      build a temp tree and check the loader
// Exit 0 ok, 1 selftest failed, 2 could not run.
import { readFileSync, readdirSync, existsSync, mkdtempSync, mkdirSync, writeFileSync, rmSync } from "node:fs";
import { join, resolve, dirname } from "node:path";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";
import { strict as assert } from "node:assert";

export function loadWorkspace(configPath = process.env.WORKSPACE_CONFIG ?? join(process.cwd(), "workspace.config.json")) {
  if (!existsSync(configPath)) throw new Error(`workspace config not found: ${configPath}`);
  const config = JSON.parse(readFileSync(configPath, "utf8"));
  const base = dirname(resolve(configPath));
  const p = config.paths ?? {};
  const skip = new Set(p.skip_dirs ?? []);
  const root = resolve(base, p.notes ?? "notes");
  const existingDirs = (names) => names.map((n) => join(root, n)).filter(existsSync);
  const walk = (dir) =>
    readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
      e.isDirectory() ? (skip.has(e.name) ? [] : walk(join(dir, e.name))) : e.name.endsWith(".md") ? [join(dir, e.name)] : [],
    );
  return {
    config,
    root,
    existingDirs,
    chatDirs: () => existingDirs(p.chat_archive ?? []),
    listNotes: () => existingDirs(config.topics ?? []).flatMap(walk).sort(),
  };
}

function selftest() {
  const tmp = mkdtempSync(join(tmpdir(), "workspace-"));
  try {
    for (const d of ["notes/alpha", "notes/alpha/scratch", "notes/beta/deep/.sweep", "notes/beta/deep/deeper/scratch", "notes/chat"])
      mkdirSync(join(tmp, d), { recursive: true });
    const touch = (f) => writeFileSync(join(tmp, f), "x");
    for (const f of ["notes/alpha/a.md", "notes/alpha/scratch/skipped.md", "notes/beta/deep/b.md", "notes/beta/deep/.sweep/skipped.md",
      "notes/beta/deep/deeper/scratch/skipped.md", "notes/alpha/readme.txt"]) touch(f);
    writeFileSync(join(tmp, "workspace.config.json"), readFileSync(join(dirname(fileURLToPath(import.meta.url)), "workspace.config.example.json")));
    const ws = loadWorkspace(join(tmp, "workspace.config.json"));
    const names = ws.listNotes().map((f) => f.slice(ws.root.length + 1));
    assert.deepEqual(names, ["alpha/a.md", "beta/deep/b.md"], "skip list applies at every depth, non-markdown ignored");
    assert.equal(ws.existingDirs(["ops"]).length, 0, "a topic folder that does not exist is dropped");
    assert.equal(ws.chatDirs().length, 1, "an existing chat folder is returned");
    rmSync(join(tmp, "notes"), { recursive: true });
    assert.deepEqual(loadWorkspace(join(tmp, "workspace.config.json")).listNotes(), [], "missing notes root is empty, not a crash");
    assert.throws(() => loadWorkspace(join(tmp, "nope.json")), /not found/, "a missing config is loud");
    console.log("workspace selftest: 5 checks pass");
  } finally {
    rmSync(tmp, { recursive: true, force: true });
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const arg = process.argv[2];
  try {
    if (arg === "--selftest") selftest();
    else {
      const ws = loadWorkspace(arg);
      console.log(JSON.stringify({ company: ws.config.company, notes_root: ws.root, topics: ws.config.topics, notes: ws.listNotes().length }, null, 2));
    }
  } catch (e) {
    console.error(e.message);
    process.exit(e.code === "ERR_ASSERTION" ? 1 : 2);
  }
}
