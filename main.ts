// Describe Your Cat in One Line — make.fun entry.
// Angle: looks, rejected furniture, and one exact 4:17 a.m. ritual
// with a hair tie delivered like rent — no other cat wears this line.
// Writes one line (1-200 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `Miso is a one-eared tabby who sleeps in the fruit bowl, ignores the $60 bed, and at 4:17 a.m. drops a single hair tie on my face like rent.`;

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry line is ${LINE.length} chars, outside 1-200`);
}
if (LINE.includes("\n") || LINE.trim() !== LINE) {
  throw new Error("entry line must be one trimmed line, no newlines");
}
console.log(`Gate check passed: ${LINE.length} chars.`);
// Structure: looks, furniture crime, timed ritual ending on rent.
if (!LINE.includes("one-eared") || !LINE.endsWith("like rent.")) {
  throw new Error("cat line lost its looks or its rent ending");
}
console.log("Structure check passed: looks first, rent last.");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
