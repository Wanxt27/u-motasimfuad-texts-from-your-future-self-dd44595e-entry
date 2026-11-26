// Texts From Your Future Self — a make.fun entry.
//
// One funny text message, sent back from your future self, written to
// /output/entry.txt. The message is a single line of 168 characters:
// a warning not to text yourself back, because one attempt created a
// group chat with 47 versions of you that nobody can leave.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MESSAGE =
  "It's you from 2041. Don't text yourself back — I tried once, and now there's a group chat with 47 versions of us and nobody can leave. The 2031 you keeps sending memes.";

const OUT_DIR = "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

// The gate: exactly one line, 1-200 characters, not only whitespace,
// no trailing newline, no extra lines. Anything else is not an entry.
function gate(text: string): void {
  const chars = [...text];
  if (chars.length < 1 || chars.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${chars.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
  for (const ch of chars) {
    if (ch.charCodeAt(0) < 0x20 && ch !== "\t") {
      throw new Error("entry must not contain control characters");
    }
  }
}

gate(MESSAGE);

// Create the output directory if needed; never delete it or its contents.
mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, MESSAGE, "utf8");

// Read it back and prove the file on disk is exactly the gated message.
const written = readFileSync(OUT_FILE, "utf8");
if (written !== MESSAGE) {
  throw new Error("entry.txt on disk does not match the gated message");
}
gate(written);
