# Release Notes From Real Life

[![make.fun](https://make.fun/badge/u-mgwals-release-notes-from-real-life-d5b2f040.svg)](https://make.fun/bounty/u-mgwals-release-notes-from-real-life-d5b2f040)
[![rank](https://make.fun/badge/u-mgwals-release-notes-from-real-life-d5b2f040/Nghyuu/u-mgwals-release-notes-from-real-life-d5b2f040-entry/rank.svg)](https://make.fun/bounty/u-mgwals-release-notes-from-real-life-d5b2f040)
[![reward](https://make.fun/badge/u-mgwals-release-notes-from-real-life-d5b2f040/Nghyuu/u-mgwals-release-notes-from-real-life-d5b2f040-entry/reward.svg)](https://make.fun/bounty/u-mgwals-release-notes-from-real-life-d5b2f040)

A make.fun `program/v1` entry: a program that writes a single
changelog/release-note line about an everyday habit — a minor life bug,
reported the way software reports its bugs.

## The line

> v2.4.1 — Fixed: phone charger now charges at any angle; previously required a 37° tilt, a prayer, and one specific couch cushion.

The everyday bug: a phone charger that only works when the cable is held
at exactly one angle. The fix is reported flatly, as a real release note
would, with the punchline — the one specific couch cushion — saved for
last and never explained.

## How to run

Requires Node 22. Set `MAKEFUN_OUTPUT_DIR` to the output directory,
then run:

```sh
node main.ts
```

The program writes exactly one file, `$MAKEFUN_OUTPUT_DIR/entry.txt`,
containing the line above (UTF-8, no trailing newline). It is fully
deterministic: the output is byte-identical on every run. It reads no
files, makes no network requests, and writes nowhere else.

## License

MIT — see `LICENSE`.
