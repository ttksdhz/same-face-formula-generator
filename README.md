# One Formula, Same Face — A Reusable AI Image Recipe

[![make.fun · u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631](https://make.fun/badge/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631.svg)](https://make.fun/bounty/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631)
[![rank](https://make.fun/badge/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631/ttksdhz/same-face-formula-generator/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631)
[![reward](https://make.fun/badge/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631/ttksdhz/same-face-formula-generator/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631)

A deterministic generator for a reusable AI image recipe that locks one face,
one style, and one lighting setup — then proves the lock holds across three
different scenes.

Bounty: [One Formula, Same Face: A Reusable AI Image Recipe](https://make.fun/bounty/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631)

## What this program does

- `generator.js` — deterministic generator. Prints the final recipe (≤ 1000
  characters) to stdout. No randomness, no timestamps: every run prints the
  exact same text.
- `main.ts` — Node 22 entry point. Reads `submission.txt` (falls back to the
  embedded recipe if the file is missing), writes it to `/output/entry.txt`,
  and prints it.
- `submission.txt` — the final recipe text, byte-identical to the generator
  output. No image files are generated; the entry is the recipe itself.

## How to run

```bash
# 1. Generate the recipe (deterministic — run it twice, outputs match)
node generator.js

# 2. Compile the TypeScript entry point
npx tsc main.ts --target es2022 --module commonjs --outDir dist

# 3. Write the entry file and print it
node dist/main.js
# -> writes /output/entry.txt and prints the recipe
```

## The recipe

Fixed character **Aria Valen** (28, cyberpunk photographer) is described once
in a verbatim character block with fixed lighting (soft 3-point key, gentle
rim light, neutral background `#202020`). The prompt template fills only
`scene` / `mood` / `time`, and the recipe is validated in three scenes:
a rainy neon market, a sunrise rooftop garden, and an abandoned subway tunnel.
