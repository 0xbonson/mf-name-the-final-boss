import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final entry: monumental stone + divine apex threat in three crisp words
const BOSS_NAME: string = "The Granite Seraph";

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });

const outputPath: string = join(outputDir, "entry.txt");
writeFileSync(outputPath, `${BOSS_NAME}\n`, "utf8");
