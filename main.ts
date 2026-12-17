import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I crash at the plot twist every night on purpose: I've buffered this movie fourteen times, and I refuse to watch you gasp at the butler who was holding the candlestick in the thumbnail.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
