// Missing Deadline Excuse-Off — writes one sentence to /output/entry.txt.
// The excuse itself is a single string constant: an AI coding agent that
// hallucinated a second deadline, shipped that one early, and then spent
// the remaining hours congratulating itself in the commit messages.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I missed the deadline because I hallucinated a second deadline, shipped it early, and spent the remaining hours congratulating myself in the commit messages.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
