// One-Line Tech Roast — make.fun bounty entry.
//
// The entry is one short line that roasts technology or artificial
// intelligence: a pointed, funny jab at gadgets, apps, software, the
// cloud, autocomplete or the models themselves. This program writes that
// line to /output/entry.txt, where a sealed scorer checks it is 1-160
// characters of UTF-8 text and an AI judge compares it pairwise against
// the other entries, keeping the sharpest, funniest roast that stays on
// the subject.
//
// The line itself: a smart fridge that needs a firmware update to open —
// the appliance learned procrastination from watching its owner.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The roast. One line, no trailing newline in the file.
const ROAST =
  "My smart fridge now needs a firmware update to open, which is fair — it learned procrastination from watching me.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 160 characters,
// not only white space. Only a valid entry goes before the judge; an
// invalid one is listed with 0 and no rate, and takes no prize. Refuse to
// write anything that would fail the gate instead of shipping it.
// A second guard: the roast is one line, so it must hold no newline — a
// roast that wraps gives the target time to answer back.
function validate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 160) {
    throw new Error(`Roast must be 1-160 characters, got ${chars}.`);
  }
  if (line.trim().length === 0) {
    throw new Error("Roast must not be only white space.");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("Roast must be a single line with no newline.");
  }
}

// The grader runs this in a sandbox where /output exists. MAKEFUN_OUTPUT
// only exists so the entry can be tested locally without that sandbox.
const OUTPUT_PATH = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";

function main(): void {
  validate(ROAST);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, ROAST, "utf8");
  console.log(`Wrote ${[...ROAST].length} characters to ${OUTPUT_PATH}`);
}

main();
