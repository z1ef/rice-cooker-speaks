// What Your Rice Cooker Has Been Waiting to Say — make.fun entry.
//
// A rice cooker finally speaks, in its own voice, in a single line.
// The scene is concrete and domestic: every morning the human lifts the
// lid to check the rice, as if nine years of perfect mornings were luck.
// The twist lands in the second half — the machine has never once been
// late, and still isn't trusted. One image (the lifted lid), one
// grievance (nine years, zero trust), no abstract joke.
//
// The program prints exactly one line to stdout and also writes it to
// /output/entry.txt (or the directory $MAKEFUN_OUTPUT_DIR names), the
// way the grader reads program/v1 entries. No other output.

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line (130 characters, limit 140). First person, the cooker's own
// voice: the lid is lifted every morning to check, as if nine years of
// perfect mornings were luck — and the turn is that it has never once
// been late, yet still isn't trusted.
const LINE =
  "You lift my lid to check the rice, as if nine years of perfect mornings were luck — never once late, and you still don't trust me.";

const MAX_CHARS = 140;

function checkLine(line: string): void {
  const chars = [...line];
  if (chars.length === 0) {
    throw new Error("rice cooker line is empty");
  }
  if (chars.length > MAX_CHARS) {
    throw new Error(
      `rice cooker line is ${chars.length} characters, over the ${MAX_CHARS} limit`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("rice cooker line is only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("rice cooker line must be a single line");
  }
}

checkLine(LINE);

// An empty or whitespace-only $MAKEFUN_OUTPUT_DIR is treated as unset:
// passing "" to mkdirSync throws, and an empty variable is a mis-set
// environment, not a request to write nowhere.
const rawOutputDir = process.env.MAKEFUN_OUTPUT_DIR?.trim();
const outputDir = rawOutputDir ? rawOutputDir : "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
// No trailing newline: the file must be exactly the one line, so what
// the grader reads is what checkLine approved, byte for byte.
writeFileSync(outputPath, LINE, "utf8");
chmodSync(outputPath, 0o644);

// Prove the round trip: read the file back and refuse to finish if it
// is not exactly the line. A silent short write would hand the judge
// a truncated joke, so fail loudly here instead. Check bytes as well as
// characters: a UTF-8 surprise or a stray newline changes the byte
// count first, and the gate scores bytes.
const written = readFileSync(outputPath);
if (
  written.length !== new TextEncoder().encode(LINE).length ||
  written.toString("utf8") !== LINE
) {
  throw new Error("entry.txt does not match the rice cooker line");
}

// Exactly the one line on stdout, nothing else.
console.log(LINE);
