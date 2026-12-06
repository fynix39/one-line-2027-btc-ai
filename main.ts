// One Line, 2027: The Bold Bitcoin and AI Call
// Writes a single bold, checkable 2027 prediction about Bitcoin and AI
// to /output/entry.txt. Deterministic, stdlib-only, no network, no secrets.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "By June 2027, Bitcoin miners will earn more renting GPUs to AI than from mining — AI rent tops 50% of miner revenue.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
