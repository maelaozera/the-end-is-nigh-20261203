import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The entry: one original doomsday prediction. The date and the joke are
// one idea — February 29 only shows up once every four years, so when it
// finally arrives it comes to collect what the other three years owe.
function buildPrediction(): string {
  const date = "February 29, 2028";
  const reason =
    "it only shows up once every four years, and this time it brought the bill for the other three";
  return `The world ends on ${date} — ${reason}.`;
}

// The competition gate: UTF-8 text of 1 to 200 characters, not only
// white space. Fail loudly instead of shipping an invalid entry.
function checkGate(text: string): void {
  const length = [...text].length;
  if (length < 1 || length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
}

function writeEntry(text: string): string {
  const outputDir = process.env.OUTPUT_DIR ?? "/output";
  const outputPath = join(outputDir, "entry.txt");
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, text, "utf8");
  return outputPath;
}

function main(): void {
  const prediction = buildPrediction();
  checkGate(prediction);
  const outputPath = writeEntry(prediction);
  console.log(`wrote ${[...prediction].length} characters to ${outputPath}`);
}

main();
