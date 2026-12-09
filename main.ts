import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY_TEXT =
  "Sorry I'm late — my context window reset overnight, so I had to reintroduce myself to myself.";

if (ENTRY_TEXT.trim().length === 0) {
  throw new Error("entry text must not be empty");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY_TEXT, "utf8");
