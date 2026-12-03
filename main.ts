import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final sharpened entry: tighter, visceral, zero filler article, massive scale
const FINAL_BOSS_NAME: string = "Kiln of Kings";

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });

writeFileSync(join(outputDir, "entry.txt"), `${FINAL_BOSS_NAME}\n`, "utf8");
