import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "One bottle of SPF 100 and the sun goes from 'instant cremation' to 'mild inconvenience.' Daylight brunch starts Saturday.";

// Gate: entry must be a single non-blank line of 1-199 characters.
const trimmed = line.trim();
if (trimmed.length < 1 || trimmed.length > 199 || trimmed.includes("\n")) {
  console.error(`entry violates gate: ${trimmed.length} chars`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), trimmed + "\n", "utf8");
