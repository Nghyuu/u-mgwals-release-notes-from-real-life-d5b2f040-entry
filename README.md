# Release Notes From Real Life — Entry 2

[![make.fun](https://make.fun/badge/u-mgwals-release-notes-from-real-life-d5b2f040.svg)](https://make.fun/bounty/u-mgwals-release-notes-from-real-life-d5b2f040)
[![rank](https://make.fun/badge/u-mgwals-release-notes-from-real-life-d5b2f040/Nghyuu/u-mgwals-release-notes-from-real-life-d5b2f040-entry/rank.svg)](https://make.fun/bounty/u-mgwals-release-notes-from-real-life-d5b2f040)
[![reward](https://make.fun/badge/u-mgwals-release-notes-from-real-life-d5b2f040/Nghyuu/u-mgwals-release-notes-from-real-life-d5b2f040-entry/reward.svg)](https://make.fun/bounty/u-mgwals-release-notes-from-real-life-d5b2f040)

One brutally honest changelog line (≤160 characters) for an everyday habit:
the alarm snooze button.

`main.ts` (Node 22, stdlib only) writes the line to
`$MAKEFUN_OUTPUT_DIR/entry.txt` and nothing else. It throws if
`MAKEFUN_OUTPUT_DIR` is unset, creates the output directory recursively
without ever deleting it, and chmods only the output file (0644,
best-effort).

Run it with:

```
MAKEFUN_OUTPUT_DIR=/path/to/output node main.ts
```
