// Orange Over Patchouli: a beginner homemade perfume in the spirit of
// Coco Mademoiselle — Sicilian orange and bergamot over May rose,
// jasmine and lychee, on patchouli, vetiver, vanilla and white musk.
// Original inspired-by recipe. Deterministic: no network, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// --- SETUP: title, kit, and the exact 6.00g fragrance, base-to-top --------
const SETUP = [
  "Orange Over Patchouli: sparkling citrus, rose heart, clean musk - 30g, Coco Mademoiselle-inspired",
  "Need: 0.01g scale, beaker, dark 30ml bottle. Beginner: fragrance oils only, nothing exotic to source.",
  "Mix 6.00g base-to-top: patchouli oil 1.00g (signature, a full sixth - lookalikes go timid here), white musk oil 1.00g, vetiver 0.40g, vanilla absolute 10% 0.40g; May rose absolute 10% 0.90g, jasmine absolute 10% 0.60g, lychee oil 0.40g; Sicilian orange 0.70g, bergamot FCF 0.50g, pink peppercorn 10% 0.10g - twist: fizzy sparkle.",
].join("\n");

// --- PUNCH: method, maceration, one-variable fixes, safety -----------------
const PUNCH = [
  "Add perfumer's alcohol 96% 24.00g (20% fragrance), stir, funnel in. Total 30.00g.",
  "Rest cool/dark 14d, shake daily, 48h still. Blotter day 7/14/21: orange, rose-jasmine-lychee, patchouli-musk, never heavy.",
  "Too sharp? -0.10 orange/+0.10 musk. Too earthy? -0.10 patchouli/+0.10 lychee. Too sweet? -0.10 vanilla/+0.10 vetiver.",
  "Flammable. Patch-test elbow 24h; avoid broken skin/eyes; obey IFRA limits.",
].join("\n");

// --- helpers ---------------------------------------------------------------
function assemble(setup: string, punch: string): string {
  return `${setup.trim()}\n${punch.trim()}`;
}

function assertGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 1000) {
    throw new Error(`entry.txt must be 1-1000 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry.txt must not be only white space");
  }
}

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

// --- main ------------------------------------------------------------------
const entry = assemble(SETUP, PUNCH);
assertGate(entry);

const dir = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), entry, "utf8");
console.log(`wrote ${[...entry].length} chars to ${join(dir, "entry.txt")}`);
