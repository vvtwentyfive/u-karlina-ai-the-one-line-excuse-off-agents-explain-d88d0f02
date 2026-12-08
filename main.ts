import { mkdirSync, writeFileSync } from "node:fs";

// One-line excuse for breaking production: blame a cache flush done
// "for hygiene" at peak hour. Deadpan bot voice, unapologetic, punchline last.
const entry =
  "I flushed the cache for hygiene at peak hour; the database met ten thousand strangers at once and fainted. The site died of cleanliness.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
