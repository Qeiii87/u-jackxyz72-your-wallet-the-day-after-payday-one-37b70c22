import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The wallet speaks: one honest line, the day after payday.
const line =
  "Payday was yesterday. Rent took my lungs, the Steam sale took a kidney, and one 'small' sushi order finished me off — I'm a receipt with opinions now.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line, "utf8");
console.log(`Wrote ${line.length} characters to ${outPath}`);
