import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Honey, I asked Siri for a recipe and now she calls every morning — I think we're dating, don't tell Grandpa.";

// Self-check the gate before writing: 1-120 characters, one sentence
// (a single terminal punctuation mark, at the end), so a bad edit fails
// loudly instead of shipping an invalid entry.
const chars = [...line].length;
const terminals = line.match(/[.!?]/g) ?? [];
if (chars < 1 || chars > 120) {
  throw new Error(`line length ${chars} outside 1-120`);
}
if (terminals.length !== 1 || !/[.!?]$/.test(line)) {
  throw new Error("line must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
