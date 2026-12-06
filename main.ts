// One Emoji for the Market Today — make.fun one-line entry.
// Writes the entry (a single emoji) to entry.txt inside the output directory.
// Friday's tape was a bloodbath (Nasdaq -2.37%, S&P -1.47%), so the coffin is the whole review.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "⚰️";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outFile = join(outputDir, "entry.txt");
writeFileSync(outFile, `${ENTRY}\n`, "utf8");
console.log(`Wrote entry to ${outFile}`);
