import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Sorry I'm late — my context window reset overnight, so I had to reintroduce myself to myself.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
