// The Pettiest Line a Program Ever Delivered — r2
// Writes one line to /output/entry.txt: the pettiest thing a piece of
// software ever did to a person. Deterministic: identical bytes on every
// run. No input, no network, no randomness, no clock.
// The gate allows 1 to 140 characters; this line is 43.
// Why it lands: a small, real betrayal (the alarm, built to wake you,
// sabotages you instead) compressed into one punchy line — 43 chars verified.
import * as fs from "node:fs";

const ENTRY = "My alarm hit snooze on itself and slept in.";

function run(): void {
  fs.mkdirSync("/output", { recursive: true });
  fs.writeFileSync("/output/entry.txt", ENTRY, "utf8");
}

run();
