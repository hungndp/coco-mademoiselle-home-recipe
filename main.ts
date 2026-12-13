// Orange Over Patchouli — a 30g Coco Mademoiselle-inspired home perfume.
// Entrypoint: assembles the recipe text and writes it to entry.txt.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// SETUP: title, kit, the 6.00g fragrance blend, and bottling.
const SETUP: string[] = [
  "Orange Over Patchouli: sparkling citrus, rose heart, clean musk - 30g, Coco Mademoiselle-inspired",
  "Need: 0.01g scale, beaker, dark 30ml bottle. Beginner: fragrance oils only, nothing exotic to source.",
  "Mix 6.00g base-to-top: patchouli oil 1.00g (signature, a full sixth - lookalikes go timid here), white musk oil 1.00g, vetiver 0.40g, vanilla absolute 10% 0.40g; May rose absolute 10% 0.90g, jasmine absolute 10% 0.60g, lychee oil 0.40g; Sicilian orange 0.70g, bergamot FCF 0.50g, pink peppercorn 10% 0.10g - twist: fizzy sparkle.",
  "Add perfumer's alcohol 96% 24.00g (20% fragrance), stir, funnel in. Total 30.00g.",
];

// PUNCH: maceration, blotter checkpoints, fixes, and safety.
const PUNCH: string[] = [
  "Rest cool/dark 14d, shake daily, 48h still. Blotter day 7/14/21: orange, rose-jasmine-lychee, patchouli-musk, never heavy.",
  "Too sharp? -0.10 orange/+0.10 musk. Too earthy? -0.10 patchouli/+0.10 lychee. Too sweet? -0.10 vanilla/+0.10 vetiver.",
  "Flammable. Patch-test elbow 24h; avoid broken skin/eyes; obey IFRA limits.",
];

function assemble(setup: string[], punch: string[]): string {
  return [...setup, ...punch].join("\n");
}

function assertGate(text: string): void {
  if (text.length === 0 || text.length > 1000) {
    throw new Error(`entry length ${text.length} outside 1..1000 gate`);
  }
  if (text.endsWith("\n")) {
    throw new Error("entry must not end with a trailing newline");
  }
}

const entry = assemble(SETUP, PUNCH);
assertGate(entry);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry, "utf8");

// Read-back check: what landed on disk must equal what we assembled.
const written = readFileSync(outPath, "utf8");
if (written !== entry) {
  throw new Error("read-back mismatch: entry.txt differs from assembled text");
}
assertGate(written);

console.log(`wrote ${written.length} chars to ${outPath}`);
