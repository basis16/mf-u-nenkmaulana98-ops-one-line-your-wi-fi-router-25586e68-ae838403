import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import assert from "node:assert/strict";

const dir = mkdtempSync(join(tmpdir(), "router-entry-"));
execFileSync(process.execPath, ["main.ts"], {
  env: { ...process.env, OUTPUT_DIR: dir },
  stdio: "pipe",
});
const text = readFileSync(join(dir, "entry.txt"), "utf8");
const line = text.trim();
assert.equal(text, line + "\n");
assert.ok(!line.includes("\n"), "exactly one line");
assert.ok(line.length >= 1 && line.length <= 280, `length ${line.length} within 1..280`);
console.log(`ok: one line, ${line.length} characters`);
console.log(line);
