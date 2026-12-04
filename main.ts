// Funniest Late Excuse: One Sentence, Judged
// Writes a single-sentence excuse for arriving late to a meeting
// to /output/entry.txt. Node standard library only.

import { mkdirSync, writeFileSync } from "node:fs";

// The output directory is /output by default; the grader may point it
// elsewhere with MAKEFUN_OUTPUT_DIR.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const excuse =
  "Sorry I'm late \u2014 I stopped to help a goose cross the road, and it thanked me by stealing my laptop and leading the police on a low-speed chase through the car park.";

// Guard the gate: a single sentence, 1-199 UTF-8 characters.
if (excuse.length < 1 || excuse.length > 199 || excuse.split(".").length - 1 > 1) {
  throw new Error("entry.txt must hold one sentence of 1-199 characters");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, excuse, "utf8");
