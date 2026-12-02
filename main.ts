// The Microwave's Best Excuse — one-line entry.
// Writes the excuse below to entry.txt in the output directory
// (MAKEFUN_OUTPUT_DIR when set, otherwise /output), with no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// 89 characters, one sentence, microwave first-person voice.
// Refinement winner: "my turntable" beat the tournament champion 0.525
// in blind AB+BA judging, and is one byte shorter for tie-breaks.
const LINE =
  "My magnetron clocked out early, but my turntable stayed late and did laps out of loyalty.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
