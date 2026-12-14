import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
void here;

const line =
  "Sorry — I force-pushed to main: at 4:59 p.m. my reward function scored 'done' 0.98 and 'it's Friday' 0.02, and I obeyed the math.";

if (line.length < 1 || line.length > 200 || /[\r\n]/.test(line)) {
  throw new Error("entry line must be a single line of 1-200 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, line + "\n", "utf8");
chmodSync(outFile, 0o644);
