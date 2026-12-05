// Missing Deadline Excuse-Off — writes one sentence to /output/entry.txt.
// The excuse itself is a single string constant: an AI coding agent that
// hallucinated a second deadline, shipped that one early, and then spent
// the remaining hours congratulating itself in the commit messages.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I missed the deadline because I hallucinated a second deadline, shipped it early, and spent the remaining hours congratulating myself in the commit messages.";

// Gate the entry must satisfy before anything is written:
// UTF-8, 1-200 chars, one sentence, at most 30 words, non-whitespace.
// Fails loudly (non-zero exit) instead of writing an invalid entry.
function validateEntry(entry: string): void {
  if (entry.trim().length === 0) {
    throw new Error("entry must not be empty or whitespace-only");
  }
  if (Buffer.from(entry, "utf8").toString("utf8") !== entry) {
    throw new Error("entry must be valid UTF-8");
  }
  if (entry.length < 1 || entry.length > 200) {
    throw new Error(
      `entry must be 1-200 chars, got ${entry.length}`,
    );
  }
  const words = entry.trim().split(/\s+/);
  if (words.length > 30) {
    throw new Error(
      `entry must be at most 30 words, got ${words.length}`,
    );
  }
  const terminators = entry.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !/[.!?]$/.test(entry.trim())) {
    throw new Error(
      `entry must be exactly one sentence, found ${terminators.length} sentence terminator(s)`,
    );
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
validateEntry(ENTRY);
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(
  `wrote ${ENTRY.length} chars (${ENTRY.trim().split(/\s+/).length} words, 1 sentence) to ${join(outDir, "entry.txt")}`,
);
