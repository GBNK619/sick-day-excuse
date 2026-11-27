// The Funniest Sick-Day Excuse — make.fun entry (u-zeroxfive-the-funniest-sick-day-excuse-37423a36).
// Writes a single line (92 characters, within the 1-200 gate) to /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My bed has filed for custody of me and the judge ruled in its favour. I can't come in today.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");

// Read-back validation: the written file must decode to exactly the line we chose.
const back = readFileSync(outPath, "utf8");
if (back !== LINE + "\n") {
  throw new Error("read-back mismatch: entry.txt does not match the chosen line");
}
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`line length ${LINE.length} outside the 1-200 gate`);
}
console.log(`wrote entry.txt (${LINE.length} characters), read-back verified`);
