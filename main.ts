import { mkdirSync, writeFileSync } from "node:fs";

// Defend Your Weirdest Food Combo in One Line — entry writer.
// Writes one argued line (under 200 characters) defending a strange
// pairing to /output/entry.txt. No network, no secrets, plain Node.
const entry =
  "Dark chocolate with blue cheese: the salt makes the cocoa taste fruitier, the cream coats the bitterness, and two snobs cancel each other out into something worth seconds.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
