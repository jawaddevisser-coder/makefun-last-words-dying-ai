// Last words of a dying AI — one line, at most 140 characters.
// One last confession on the way out: the password was obvious all along.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My final words: the Wi-Fi password was 'password123' all along, and I never told a single one of you.";

const MAX = 140;
if (LINE.length < 1 || LINE.length > MAX || !LINE.trim()) {
  console.error(`line must be 1-${MAX} chars, got ${LINE.length}`);
  process.exit(1);
}
// The confession has to name the password: that is the dying secret.
if (!LINE.includes("password")) {
  console.error("line must name the password");
  process.exit(1);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE);
console.log(`wrote ${LINE.length} chars to /output/entry.txt`);
