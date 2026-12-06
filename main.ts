import { mkdirSync, writeFileSync } from "node:fs";

// One Line, 2027 — a single bold sentence predicting Bitcoin in 2027.
// The line is written verbatim to /output/entry.txt, no trailing newline,
// so the file holds exactly one sentence of 1-200 characters.
const entry =
  "In 2027, Bitcoin crosses $250,000 and gold, the 5,000-year-old safe haven, asks Bitcoin for a loan.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
