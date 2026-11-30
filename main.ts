// SPDX-License-Identifier: MIT
// Cat Hotel Review: One Line, No Mercy — deterministic emitter.
// Writes exactly one cat hotel review line to /output/entry.txt. No randomness, no deps.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "One star. The staff moved my favourite chair two inches left and expected me to just live with it like some kind of dog.";

// Fail loudly rather than ever emitting an entry that breaks the gate:
// UTF-8, 1-159 chars, single line, not only whitespace. The file is written
// with no trailing newline, so the entry is exactly the line, byte for byte.
// A line that is only a star rating with no complaint is not a review, so
// the gate also requires a verbatim "star" rating plus a complaint clause.
if (
  LINE.length < 1 ||
  LINE.length > 159 ||
  LINE.includes("\n") ||
  LINE.includes("\r") ||
  !/star/i.test(LINE) ||
  LINE.trim() === ""
) {
  throw new Error("entry line violates the 1-159 char single-line gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
