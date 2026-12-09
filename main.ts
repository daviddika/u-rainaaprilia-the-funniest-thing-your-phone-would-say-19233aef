// SPDX-License-Identifier: MIT
// The Funniest Thing Your Phone Would Say — writes one line, in the phone's
// own voice, to $MAKEFUN_OUTPUT_DIR/entry.txt (or /output/entry.txt).
// Node 22, standard library only. No network, no randomness, no dates:
// the same input always produces the same output file.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: 104 characters, one line. The phone flips the blame — its
// owner dropped it in the toilet, yet still trusts it with their banking.
const ENTRY =
  "You dropped me in the toilet once and still trust me with your banking \u2014 so who's the reckless one here?";

// Upper bound of the bounty gate, in characters (code points, so the
// em dash in the line counts as one character, not three bytes).
const MAX_CHARS = 200;

function fail(message) {
  console.error(`error: ${message}`);
  process.exit(1);
}

// Count characters as code points so multi-byte characters (like —)
// are measured the way the bounty gate measures them.
const charCount = [...ENTRY].length;

// Revision: gate checks extracted into a validate() function (output unchanged).
function validate(text, count) {
  if (text.trim().length === 0) {
    fail("the entry is blank — it must be the funniest thing a phone would say");
  }
  if (count < 1 || count > MAX_CHARS) {
    fail(
      `entry is ${count} characters, outside the 1-${MAX_CHARS} character gate`
    );
  }
  if (text.includes("\n") || text.includes("\r")) {
    fail("entry must be exactly one line (no embedded newline or carriage return)");
  }
}

validate(ENTRY, charCount);

// Decide where the output goes. The grader sets MAKEFUN_OUTPUT_DIR;
// /output is the documented fallback when it is absent.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outPath = join(outDir, "entry.txt");

// Write the line with a single trailing newline.
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, `${ENTRY}\n`, "utf8");

console.log(`wrote ${charCount} characters to ${outPath}`);
