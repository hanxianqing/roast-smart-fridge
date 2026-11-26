import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Roast the Smart Fridge: one line, at most 160 characters.
// Fresh angle: the fridge is not a gadget that orders too much milk —
// it is a witness with a camera. It filmed a specific 2 a.m. food crime
// and now judges us for it, kale order and all.
const LINE =
  "My smart fridge filmed me eating shredded cheese from the bag at 2 a.m., then ordered more kale — it has the footage, and it has opinions.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// Gate self-check: the entry must be 1–160 UTF-8 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 160 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-160 characters, got ${LINE.length}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
