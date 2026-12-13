// Pink-Pepper Dawn: a beginner homemade perfume in the spirit of
// Coco Mademoiselle — Sicilian orange and bergamot over May rose,
// jasmine and lychee, on patchouli, vetiver, vanilla and white musk.
// Original inspired-by recipe. Deterministic: no network, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// --- SETUP: title, kit, and the exact 6.00g fragrance, base-to-top --------
const SETUP = [
  "Pink-Pepper Dawn: sparkling orange, rose & clean patchouli musk - 30g, Coco Mademoiselle-inspired",
  "Need: 0.01g scale, beaker, dark 30ml spray bottle.",
  "Mix 6.00g base-to-top: 1.20g white musk fragrance oil, 0.90g patchouli oil, 0.60g vanilla absolute 10%, 0.30g vetiver oil; 0.80g May rose absolute 10%, 0.60g jasmine absolute 10%, 0.40g lychee fragrance oil; 0.60g Sicilian orange oil, 0.50g bergamot FCF oil, 0.10g pink peppercorn oil 10% - my twist: fizzy sparkle. (10% pre-diluted in alcohol: trace notes weighable.)",
].join("\n");

// --- PUNCH: method, maceration, one-variable fixes, safety -----------------
const PUNCH = [
  "Swirl 10s after each. Add 24.00g perfumer's alcohol 96% (20% fragrance/80% alcohol), stir, funnel in.",
  "Rest cool/dark 14 days, shake daily, then 48h still. Citrus sparkles, rose-jasmine-lychee blooms, patchouli-vetiver-vanilla-musk dries clean, never heavy.",
  "Too sharp? Change one thing next batch: -0.10g orange, +0.10g musk. Too earthy? -0.10g patchouli, +0.10g lychee.",
  "Flammable. Patch-test inner elbow 24h; avoid broken skin and eyes; obey suppliers' IFRA skin limits.",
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
