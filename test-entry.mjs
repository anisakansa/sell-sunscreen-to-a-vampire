import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const repo = new URL(".", import.meta.url).pathname;
const node = process.env.NODE22 ?? "/home/hatch/workspace/tools/makefun/node22/bin/node";

const outDir = mkdtempSync(join(tmpdir(), "vampire-test-"));
execFileSync(node, [join(repo, "main.ts")], {
  cwd: "/tmp",
  env: { ...process.env, MAKEFUN_OUTPUT_DIR: outDir },
  stdio: "inherit",
});

const raw = readFileSync(join(outDir, "entry.txt"), "utf8");
const text = raw.replace(/\n$/, "");
if (text.trim().length === 0) throw new Error("FAIL: whitespace-only");
if (text.length < 1 || text.length > 199) throw new Error(`FAIL: length ${text.length} outside 1-199`);
if (text.includes("\n")) throw new Error("FAIL: more than one line");
console.log(`OK: ${text.length} chars, single line`);
