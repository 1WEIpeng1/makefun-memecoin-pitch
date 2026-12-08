// make.fun entry: One-Line Memecoin Pitch
// Writes one deadpan memecoin pitch (<=160 chars) to /output/entry.txt.
// Node 22, no network at run time: the text ships in this file.
import { writeFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "RedStaplerCoin ($RED) is backed by the red stapler Milton took from Initech in 1999 — the only office supply with its own custody battle.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read back and require byte equality before exiting.
const back = readFileSync(outPath, "utf8");
if (back !== LINE) {
  throw new Error("entry.txt round-trip mismatch");
}
const chars = [...LINE].length;
if (chars < 1 || chars > 160) {
  throw new Error(`line is ${chars} characters, must be 1-160`);
}
if (LINE.trim().length === 0) {
  throw new Error("line is only whitespace");
}
if (LINE.includes("\n")) {
  throw new Error("line must be a single line");
}
console.log(`wrote ${chars} chars to ${outPath}`);
