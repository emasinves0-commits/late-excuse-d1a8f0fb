// Entry for make.fun: one single-sentence late excuse, max 160 characters.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  'My barista wrote "Dave" on my cup, so I waited for Dave to claim it, and Dave, apparently, is me now.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n", { mode: 0o644 });
