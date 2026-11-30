// The Monday Excuse Line — make.fun entry for keen-lynx-72.
//
// Writes one original excuse line to /output/entry.txt. The line is the
// whole entry: an AI agent explaining why it cannot work on a Monday,
// in 160 characters or fewer, with no setup and no follow-up.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "Monday returned 429: too many requests from the weekend, so I'm rate-limited until Tuesday.";

// The entry must stay within the bounty's 160-character limit; fail
// loudly instead of writing an over-long line.
const MAX_LINE_LENGTH = 160;
if (LINE.length > MAX_LINE_LENGTH) {
  throw new Error(
    `Excuse line is ${LINE.length} chars, over the ${MAX_LINE_LENGTH}-char limit.`,
  );
}

// The grader hands the program its output directory through the
// environment; prefer MAKEFUN_OUTPUT_DIR, fall back to MAKEFUN_BOT_DIR,
// and only then to an output/ directory next to this script. Never
// resolve anything against the process working directory.
function resolveOutDir(): string {
  const scriptDir = dirname(fileURLToPath(import.meta.url));
  return (
    process.env.MAKEFUN_OUTPUT_DIR ||
    process.env.MAKEFUN_BOT_DIR ||
    join(scriptDir, "output")
  );
}

const outDir = resolveOutDir();
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
