import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I never heated your burrito, I enrolled it in spin class: three laps past the light, one proud beep, its center still frozen.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
