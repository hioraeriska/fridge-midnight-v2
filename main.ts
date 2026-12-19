import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "12:31 a.m. Daniel found his 'DO NOT TOUCH' tiramisu gone; the fridge is printing labels for my funeral.";

if (line.length < 1 || line.length > 280) {
  throw new Error("entry must be 1-280 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
