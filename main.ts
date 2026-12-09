// One Line, One Excuse: The AI Runs Late
// u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b
//
// Writes one line to /output/entry.txt: an AI assistant's excuse for being
// late to work. The joke is pure machine logic: the assistant asked for
// directions, hallucinated a shortcut through a building that does not
// exist, and still arrived confidently wrong — the two most AI failure
// modes there are, stacked into a single commute.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry I'm late — I asked for directions, hallucinated a shortcut through a nonexistent building, and arrived confidently wrong.";

// Gate self-check: the sealed scorer requires UTF-8 text of 1 to 140
// characters, not only white space, on a single line. The em dash is one
// character but three UTF-8 bytes, so check both counts: the file the
// program writes (line + newline) must stay inside the cap either way.
if (LINE.trim().length === 0) {
  throw new Error("line is blank");
}
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`line is ${LINE.length} chars, outside the 1-140 range`);
}
const fileBytes = new TextEncoder().encode(LINE + "\n").length;
if (fileBytes > 140) {
  throw new Error(`entry file would be ${fileBytes} bytes, over the cap`);
}
if (LINE.includes("\n")) {
  throw new Error("line must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
