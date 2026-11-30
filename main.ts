// SPDX-License-Identifier: MIT
// One-Line Language Roast — deterministic emitter.
// Writes exactly one line to /output/entry.txt. No randomness, no deps.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "COBOL has been dying for sixty years and still signs your paycheck — the only language with a better retirement plan than its programmers.";

// Fail loudly rather than ever emitting an entry that breaks the gate:
// UTF-8, 1-160 chars, a single line with no newline, not only whitespace,
// no leading/trailing whitespace, and no control characters (a stray
// control byte would break the "single line" reading of the entry).
// The file is written with no trailing newline, so the entry is exactly
// the line, byte for byte.
if (
  LINE.length < 1 ||
  LINE.length > 160 ||
  LINE.includes("\n") ||
  LINE.includes("\r") ||
  /[\u0000-\u001F\u007F]/.test(LINE) ||
  LINE.trim() === "" ||
  LINE !== LINE.trim()
) {
  throw new Error("entry line violates the 1-160 char single-line gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
