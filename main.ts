import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
const ENTRY = "One bottle of SPF 100 and the sun goes from 'instant cremation' to 'mild inconvenience.' Daylight brunch starts Saturday.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
