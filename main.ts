// main.ts — Node 22 entry point for the "One Formula, Same Face" bounty entry.
// Reads submission.txt (falls back to the embedded recipe if the file is
// missing), writes the recipe to /output/entry.txt, and prints it to stdout.
// Note: the output is the recipe text only — no image files are generated,
// per the bounty rules (entry.txt, 1–1000 characters, UTF-8).
declare function require(name: string): any;
declare const __dirname: string;
declare const process: any;

const fs = require("fs");
const path = require("path");

// Embedded fallback — byte-identical to generator.js output / submission.txt.
const EMBEDDED_RECIPE: string = [
  "ONE FORMULA, SAME FACE",
  "CHARACTER: Aria Valen, 28, cyberpunk photographer; oval face, high cheekbones, almond eyes, amber irises, thin arched brows, small nose, full lips, faint scar above right brow; shoulder-length neon-blue bob, side bangs; matte black jacket with silver circuit embossing, dark cargo pants, silver utility belt, matte boots, metallic eyeliner.",
  "LIGHT: soft 3-point key, gentle rim light, neutral background #202020.",
  'TEMPLATE: "[CHARACTER] | Scene: {scene} | Mood: {mood} | Time: {time} | Shot: 85mm f/1.4, shallow depth of field, cinematic grade, 4K"',
  "CHECKLIST: reuse CHARACTER word-for-word; fill only scene/mood/time; never change lighting words; comma-separated attributes, no extra facial adjectives; end with lens + resolution tags.",
  "PROOF: 1) Rainy neon market, holo stalls, wet pavement — mysterious, night. 2) Sunrise rooftop garden, chrome roses in fog — calm, dawn. 3) Abandoned subway tunnel, flickering emergency lights, graffiti wall — tense, dusk.",
].join("\n");

function loadRecipe(): string {
  const submissionPath = path.join(__dirname, "submission.txt");
  try {
    return fs.readFileSync(submissionPath, "utf8").replace(/\n$/, "");
  } catch {
    return EMBEDDED_RECIPE;
  }
}

function main(): void {
  const recipe = loadRecipe();
  const outPath = "/output/entry.txt";
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, recipe + "\n", "utf8");
  process.stdout.write(recipe + "\n");
}

main();
