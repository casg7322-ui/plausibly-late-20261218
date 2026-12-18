// Plausibly Late: one 157-char line, written only to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Benefit first, concrete matching (calendar/weather/commute), no-repeat memory, pardon close.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Plausibly Late writes funny, believable late excuses matched to your calendar, weather and commute, and never repeats one to your boss. Download your pardon.";

if (line.length < 1 || line.length > 160) {
  throw new Error(`line must be 1-160 characters, got ${line.length}`);
}
if (line.includes("\n")) {
  throw new Error("line must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`wrote entry.txt (${line.length} chars)`);
