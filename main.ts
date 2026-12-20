// One Packet, One Genius Upgrade
// Writes a single sentence naming the best upgrade for instant noodles.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sentence =
  "Whisk one egg yolk into the steaming broth off the boil and the thin soup turns silky, golden and rich, clinging to every strand like a savory carbonara sauce.";

if (sentence.trim().length === 0) {
  throw new Error("sentence must not be blank");
}
if (sentence.length > 180) {
  throw new Error(`sentence is ${sentence.length} characters, over the 180 limit`);
}
if (/[\r\n]/.test(sentence)) {
  throw new Error("sentence must be a single line");
}
// Exactly one sentence: a single terminal period and no other
// sentence-ending punctuation anywhere before it.
if (!sentence.endsWith(".") || /[.!?]/.test(sentence.slice(0, -1))) {
  throw new Error("sentence must be exactly one sentence ending in a period");
}
// The gate counts characters of UTF-8 text; guard the encoded size too.
if (new TextEncoder().encode(sentence).length > 180) {
  throw new Error("sentence exceeds 180 bytes when encoded as UTF-8");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), sentence, "utf8");
