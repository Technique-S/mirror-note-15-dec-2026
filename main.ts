// v2: gate the line, write it, and read it back to prove what landed.
import { writeFileSync, mkdirSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { LINE, isValid } from "./mirror.ts";

if (!isValid(LINE)) {
  console.error("line failed the gate: 1-280 chars, one line, not blank");
  process.exit(1);
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
const path = `${out}/entry.txt`;
writeFileSync(path, LINE, "utf8");

const back = readFileSync(path, "utf8");
if (back !== LINE) {
  console.error("read-back mismatch");
  process.exit(1);
}
console.log(
  "wrote", path, Buffer.byteLength(LINE, "utf8"), "bytes",
  createHash("sha256").update(LINE).digest("hex"),
);
