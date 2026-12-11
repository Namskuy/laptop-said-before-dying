// The Funniest One-Line Thing Your Laptop Said Before Dying
// Writes one line (1-120 chars) to <output>/entry.txt.
// The laptop speaks in the first person ("I") as it dies at 1% battery:
// it has just betrayed its owner to the boss, and the boss is summoning
// them both. Output dir honours MAKEFUN_OUTPUT_DIR, fallback /output.
// Never chmod the output directory itself (the grader owns that mount).
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "At 1%, I emailed Dave the 47 tabs you called 'research.' He replied at 9:04: 'My office. Now. Bring your laptop.'";

// The gate refuses anything outside 1-120 chars or only whitespace,
// so fail loudly here instead of writing an entry that cannot score.
if (LINE.length < 1 || LINE.length > 120 || !LINE.trim()) {
  throw new Error(`entry line is ${LINE.length} chars, outside the 1-120 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
