// Local gate test for sell-sunscreen entry (run: node test-entry.mjs <dir-with-entry.txt>)
// Checks: file exists, UTF-8, 1-199 chars, single line, not whitespace-only.
import { readFileSync } from "node:fs";
import { join } from "node:path";

const dir = process.argv[2];
if (!dir) {
  console.error("usage: node test-entry.mjs <output-dir>");
  process.exit(2);
}
const raw = readFileSync(join(dir, "entry.txt"), "utf8");
const fail = (msg) => {
  console.error("FAIL: " + msg);
  process.exit(1);
};
if (raw.length === 0) fail("entry.txt is empty");
if (raw.trim().length === 0) fail("entry.txt is whitespace-only");
if (raw.length < 1 || raw.length > 199)
  fail(`length ${raw.length} chars outside 1-199`);
if (raw.includes("\n") || raw.includes("\r"))
  fail("entry is not a single line");
console.log(`OK: ${raw.length} chars, single line`);
