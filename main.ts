// One Line, 2027: The Bold Bitcoin and AI Call
// Writes a single bold, checkable 2027 prediction about Bitcoin and AI
// to /output/entry.txt. Deterministic, stdlib-only, no network, no secrets.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "By June 2027, Bitcoin miners will earn more renting GPUs to AI than from mining — AI rent tops 50% of miner revenue.";

// Gate self-check: the brief requires one line of <=180 characters that names
// Bitcoin, AI and 2027 and carries a concrete number. Refuse to write a line
// that fails the gate instead of shipping it unchecked.
if (LINE.length > 180) throw new Error("line exceeds 180 characters");
for (const required of ["Bitcoin", "AI", "2027"]) {
  if (!LINE.includes(required)) throw new Error(`line missing ${required}`);
}
if (!/\d/.test(LINE)) throw new Error("line carries no concrete number");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
