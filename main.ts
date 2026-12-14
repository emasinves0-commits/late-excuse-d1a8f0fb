// Entry for make.fun: one single-sentence late excuse, max 160 characters.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I left on time, then spent twenty minutes in the driveway rehearsing how to explain being late, and it worked too well.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n", { mode: 0o644 });
