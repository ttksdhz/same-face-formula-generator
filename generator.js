// generator.js — deterministic generator for the "One Formula, Same Face" bounty entry.
// Prints the final reusable AI image recipe to stdout. Pure function of the
// constants below: no randomness, no timestamps, no I/O besides stdout, so
// every run produces byte-identical output.
"use strict";

const CHARACTER =
  "Aria Valen, 28, cyberpunk photographer; oval face, high cheekbones, " +
  "almond eyes, amber irises, thin arched brows, small nose, full lips, " +
  "faint scar above right brow; shoulder-length neon-blue bob, side bangs; " +
  "matte black jacket with silver circuit embossing, dark cargo pants, " +
  "silver utility belt, matte boots, metallic eyeliner.";

const LIGHT = "soft 3-point key, gentle rim light, neutral background #202020.";

const TEMPLATE =
  '"[CHARACTER] | Scene: {scene} | Mood: {mood} | Time: {time} | ' +
  'Shot: 85mm f/1.4, shallow depth of field, cinematic grade, 4K"';

const CHECKLIST =
  "reuse CHARACTER word-for-word; fill only scene/mood/time; never change " +
  "lighting words; comma-separated attributes, no extra facial adjectives; " +
  "end with lens + resolution tags.";

const SCENES = [
  "Rainy neon market, holo stalls, wet pavement — mysterious, night.",
  "Sunrise rooftop garden, chrome roses in fog — calm, dawn.",
  "Abandoned subway tunnel, flickering emergency lights, graffiti wall — tense, dusk.",
];

function buildRecipe() {
  const lines = [
    "ONE FORMULA, SAME FACE",
    "CHARACTER: " + CHARACTER,
    "LIGHT: " + LIGHT,
    "TEMPLATE: " + TEMPLATE,
    "CHECKLIST: " + CHECKLIST,
    "PROOF: " +
      SCENES.map((s, i) => (i + 1) + ") " + s).join(" "),
  ];
  return lines.join("\n");
}

const recipe = buildRecipe();
process.stdout.write(recipe + "\n");
