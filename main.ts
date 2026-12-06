import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE = "By Q3 2027, an autonomous trading agent will crash Bitcoin 19% in eleven seconds — and get promoted to risk officer before the SEC finishes its coffee.";

// The bounty caps the sentence at 200 characters: refuse to emit anything
// that would score an invalid entry instead of writing it out silently.
const length = [...LINE].length;
if (length === 0 || length > 200) {
  throw new Error(`entry line is ${length} characters, must be 1-200`);
}

const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8");
chmodSync(outPath, 0o644);
