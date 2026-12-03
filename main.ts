import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "My magnetron took the night off, so your burrito got spin class instead: three laps, one beep, still cold in the middle.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
