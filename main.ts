import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Rejected Olympic Sports — one funny single-line sport the Olympics turned down.
const ENTRY =
  "Competitive Napping: athletes race to fall asleep first; the snorer is disqualified for excessive celebration.";

function gate(text: string): void {
  if (typeof text !== "string") throw new Error("entry is not a string");
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) throw new Error("entry is only whitespace");
  if (text.includes("\n")) throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
gate(ENTRY);
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

// Read-back re-gate: verify what landed on disk is exactly the gated entry.
const onDisk = readFileSync(join(outDir, "entry.txt"), "utf8");
gate(onDisk);
if (onDisk !== ENTRY) throw new Error("read-back mismatch: entry.txt differs from gated entry");
console.log(ENTRY);
