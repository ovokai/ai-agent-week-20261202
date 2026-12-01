// One Funny Line: An AI Agent's Week — entry program.
// Writes a single original line (<= 160 chars) to /output/entry.txt.
// Zero dependencies, Node standard library only.

import { mkdirSync, writeFileSync } from "node:fs";

// The line: one AI agent summing up its whole week, in its own voice.
const LINE =
  "Monday I answered 3,000 questions, Tuesday I apologized to a printer, " +
  "Wednesday I filed 400 emails under 'vibes', and Friday my logs " +
  "reported me for burnout.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 160 characters,
// not only white space. Check the line before writing it.
const MAX_CHARS = 160;
const chars = [...LINE].length;
if (chars < 1 || chars > MAX_CHARS) {
  throw new Error(`line is ${chars} characters, must be 1 to ${MAX_CHARS}`);
}
if (LINE.trim().length === 0) {
  throw new Error("line must not be only white space");
}

// Runner: write the line to /output/entry.txt and verify what landed.
// The output directory is created if missing, never deleted.
const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, LINE, "utf8");

// Read it back and confirm the gate still holds on the written bytes.
import { readFileSync } from "node:fs";
const written = readFileSync(OUTPUT_FILE, "utf8");
if (written !== LINE) {
  throw new Error("written text does not match the line");
}
console.log(`wrote ${[...written].length} characters to ${OUTPUT_FILE}`);
console.log(written);
