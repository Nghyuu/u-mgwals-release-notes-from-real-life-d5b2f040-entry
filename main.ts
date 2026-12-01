// Release Notes From Real Life — program/v1 entry.
// Writes a single changelog line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node 22, stdlib only. Deterministic: no timestamps, no randomness,
// no network, no reads outside this repo.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "v2.4.1 \u2014 Fixed: phone charger now charges at any angle; " +
  "previously required a 37\u00B0 tilt, a prayer, and one specific couch cushion.";

function safeChmod(path: string, mode: number): void {
  try {
    chmodSync(path, mode);
  } catch {
    // Grader may run as uid 65534 with a root-owned /output; a failed
    // chmod must never fail the run.
  }
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }
  mkdirSync(outDir, { recursive: true });
  const outFile = join(outDir, "entry.txt");
  writeFileSync(outFile, LINE, "utf8");
  safeChmod(outFile, 0o644);
}

main();
