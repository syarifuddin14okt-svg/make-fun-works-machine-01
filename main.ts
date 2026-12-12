// It Works on My Machine: One Line Excuse
// Node 22 standard library only. No dependencies.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse: one exact difference (a .env only this laptop has), the
// hour nobody should be deploying, and the audience nobody wanted.
const line =
  "It works on my machine — my .env has the one password prod never got, it's 2:47 a.m., and the CEO just joined the Zoom to watch it fail live.";

function validate(text: string): void {
  // Count Unicode code points, not UTF-16 units, so the em dash and any
  // future punctuation are measured the way a reader counts them.
  const length = [...text].length;
  if (length < 1 || length > 200) {
    throw new Error(`Line must be 1-200 characters, got ${length}`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("Line must be a single line (no CR or LF)");
  }
  if (text !== text.trim()) {
    throw new Error("Line must not have leading or trailing whitespace");
  }
  if (!text.toLowerCase().startsWith("it works on my machine")) {
    throw new Error('Line must start with "It works on my machine"');
  }
}

validate(line);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, line + "\n", "utf8");
console.log(line);
console.log(`Wrote ${[...line].length} characters to ${outputPath}`);
