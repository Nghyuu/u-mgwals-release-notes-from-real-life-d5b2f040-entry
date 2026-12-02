// Release-notes entry writer.
// Emits the v2.1.0 changelog one-liner into the grader's output dir.
// Stdlib only; no network, no assets, no side effects beyond entry.txt.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

// The full release note, exactly as it must appear in entry.txt.
const releaseNote =
  "v2.1.0 — Fixed: snooze button removed; you hit it 7 times, woke at 9:47, and still blamed the alarm.";

// The harness hands us the output directory; refuse to guess one.
const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// A one-line entry: 1 to 160 characters, nothing more.
if (releaseNote.length < 1 || releaseNote.length > 160) {
  throw new Error(`entry line must be 1-160 chars, got ${releaseNote.length}`);
}

// Resolve the destination relative to this script, not the cwd.
const here = dirname(fileURLToPath(import.meta.url));
void here;

mkdirSync(outDir, { recursive: true });

const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, releaseNote, "utf8");

// File readable by the grader; the directory itself is left alone.
try {
  chmodSync(entryPath, 0o644);
} catch {
  // Some sandboxes forbid chmod; the write already succeeded.
}
