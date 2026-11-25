// Alien Field Notes: The Two Day Earth Review
// Entry program: writes one original one-line review of planet Earth,
// as left by an alien tourist, to /output/entry.txt.
// Gate: UTF-8 text, 1 to 200 characters, not only white space.
// Node 22 stdlib only. No network, no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line, written in my own words. One joke only: the locals
// invented machines so they would not have to walk, then pay to walk
// on machines. Opens with a star rating like a real review, closes
// with a verdict, and the punch ("briefly") lands at the end.
const ENTRY =
  "Five stars. They invented machines to walk for them, then pay to walk on machines. Would visit again — briefly.";

const MAX_CHARS = 200;

function validate(text: string): void {
  if (typeof text !== "string" || text.length === 0) {
    throw new Error("entry must not be empty");
  }
  if (text.length > MAX_CHARS) {
    throw new Error(
      `entry is ${text.length} characters, over the 200-character gate`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // The gate counts characters; confirm the text round-trips as UTF-8.
  const roundTripped = Buffer.from(text, "utf8").toString("utf8");
  if (roundTripped !== text) {
    throw new Error("entry is not clean UTF-8 text");
  }
}

function main(): void {
  validate(ENTRY);
  // Never remove the output directory itself: the grader mounts it,
  // so only create it (recursive) and write the file inside it.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`wrote entry.txt (${ENTRY.length} chars)`);
}

main();
