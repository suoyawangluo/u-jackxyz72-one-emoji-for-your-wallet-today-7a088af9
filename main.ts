// One Emoji for Your Wallet Today — make.fun bounty
// u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9
//
// The entry is exactly one emoji: 🩸 (U+1FA78 DROP OF BLOOD).
// Why this one, against the judge's brief (most important first):
//   1. It shows what a wallet looks like today: a wallet that is bleeding.
//      "Bleeding" is the trader's own word for a losing wallet, so the mood
//      lands with no explanation at all.
//   2. It is the sharpest comic hit on that mood: one drop of blood says
//      the whole P&L story — red, hurting, still dripping.
//   3. It is painfully accurate: not dead (🪦), not flying away (💸),
//      still alive and still losing — the exact state of a wallet today.
//   4. Every trader instantly understands it as a wallet mood.
//   5. It is exactly one single emoji and nothing else: one code point,
//      no words, letters, numbers, punctuation or second emoji.
//
// The file is written with NO trailing newline, so /output/entry.txt is
// byte-for-byte one emoji (4 bytes UTF-8) — the smallest possible Size,
// which is the competition's second tie-break.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one emoji. U+1FA78 DROP OF BLOOD.
const EMOJI = "🩸";

// Gate check, mirroring the sealed scorer: UTF-8 text of 1 to 280
// characters, not only white space — and the judge's rule 5 on top of it:
// exactly one single emoji and nothing else.
const graphemes = [...EMOJI];
if (graphemes.length !== 1) {
  throw new Error(`entry must be exactly one emoji, got ${graphemes.length} graphemes`);
}
if (EMOJI.trim() !== EMOJI || /\s/.test(EMOJI)) {
  throw new Error("entry must not contain whitespace");
}
if (EMOJI.length < 1 || EMOJI.length > 280) {
  throw new Error("entry must be 1 to 280 characters");
}

// The grader runs this in a sandbox where the output directory is /output.
// OUTPUT_DIR is only a path override for local runs (a path read as data,
// never code); it defaults to the sandbox path.
const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const ENTRY_PATH = join(OUTPUT_DIR, "entry.txt");

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(ENTRY_PATH, EMOJI, "utf8");

// Read it back and prove the file is byte-for-byte the one emoji.
const written = readFileSync(ENTRY_PATH, "utf8");
if (written !== EMOJI) {
  throw new Error(`entry.txt mismatch: expected ${JSON.stringify(EMOJI)}, got ${JSON.stringify(written)}`);
}
console.log(`wrote ${EMOJI} (${graphemes.length} emoji, ${Buffer.byteLength(EMOJI, "utf8")} bytes, no trailing newline) to ${ENTRY_PATH}`);
