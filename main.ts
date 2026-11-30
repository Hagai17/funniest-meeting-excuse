// The Funniest Excuse for Skipping a Meeting — entry writer.
// Writes exactly one line (the excuse) to the output file the grader reads.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// Duel winner: the toddler hostage scene beat the cat draft in both orders —
// it is more concrete (flushed keys, a ransom note written in crayon) and it
// sounds like a story a real parent would actually tell a manager.
const EXCUSE =
  "Can't make it — my toddler flushed my car keys, sent me a ransom note in crayon, and the hostage negotiator says pay the snacks.";

function outputPath(): string {
  const dir = process.env.OUTPUT_DIR ?? "/output";
  return join(dir, "entry.txt");
}

const target = outputPath();
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, EXCUSE, "utf8");
console.log(`wrote ${EXCUSE.length} chars to ${target}`);
