// Late Line, Big Laugh — one funny excuse for being late to work.
// The program writes the entry text to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Sorry I'm late — my GPS rerouted me through 2019, and I had to explain to my younger self why I'm still not a morning person.";

// The gate allows 1 to 140 characters; fail loudly instead of
// submitting an over-long line that would score 0.
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`entry is ${ENTRY.length} chars, cap is 140`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
