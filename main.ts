import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Yesterday I held $1,760; you promised rent first, then spent $83.97 at the Steam sale at 1:14 a.m. — I'm not empty, I'm hosting eleven games you'll never install.";

// Self-check against the gate before writing anything.
const charCount = [...entry].length;
if (entry.trim().length === 0) {
  throw new Error("entry must not be blank");
}
if (charCount > 200) {
  throw new Error(`entry is ${charCount} characters; the limit is 200`);
}
if (/[\u0000-\u001f\u007f]/.test(entry)) {
  throw new Error("entry must be a single line with no control characters");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
