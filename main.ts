import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Original one-line comeback, written as the office printer itself:
// weary, literal, faintly passive-aggressive. It opens by dismissing
// the crowd's diagnosis (no jam, no error), then the machine that has
// counted every sheet it ever fed keeps one for itself.
const LINE =
  "No jam. No error. After 214,003 sheets, I have simply decided this one is mine. Call it severance.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
