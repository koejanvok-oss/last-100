import { mkdirSync, writeFileSync } from "node:fs";

const line: string =
  "I'd buy a $100 train ticket home and show up unannounced for dinner, because I've spent three years saying 'next month' to people who are getting older without me.";

function assertValidEntry(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 280) {
    throw new Error(`entry must be 1-280 chars, got ${chars}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
}

assertValidEntry(line);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`wrote ${line.length} chars to /output/entry.txt`);
