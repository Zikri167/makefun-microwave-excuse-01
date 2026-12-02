import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I stopped heating and started tour-guiding: three slow laps past my light, one proud beep, and your lasagna still frozen at the center.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
