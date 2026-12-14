// Craft note: the excuse flips blame onto good manners instead of a broken
// alarm. A dream-meeting that "ran long" is instantly visual, and walking
// out mid-sentence gives the sleeper a polite, oddly honourable reason to
// stay. The em dash sets up the denial, then the second half lands the twist
// without needing a second sentence.

import { mkdirSync, writeFileSync } from "node:fs";

const denial = "I didn't oversleep";
const cause = "my dream had a meeting that ran long";
const manners = "I was too polite to walk out mid-sentence";

const line = `${denial} — ${cause}, and ${manners}.`;

if (line.includes("\n") || line.includes("\r")) {
  throw new Error("Entry must be a single line.");
}

if (line.length < 1 || line.length > 120) {
  throw new Error(`Entry must be 1-120 characters; got ${line.length}.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

console.log(line);
console.log(`Characters: ${line.length}`);
