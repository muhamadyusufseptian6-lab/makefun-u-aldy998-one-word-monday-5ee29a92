// SPDX-License-Identifier: MIT
// One Word Monday — writes the single winning word to /output/entry.txt.
// Node 22+, stdlib only, deterministic: the same word on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The winning word, chosen by mock-judging five candidates against the
// judge brief (snooze > again > relapse > reboot > groan).
const WORD = "snooze";

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, WORD, "utf8");
console.log(`Wrote ${WORD.length} chars to ${outPath}`);
