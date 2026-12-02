// Last Words at 1 Percent — make.fun entry.
// Writes one line — a phone's last words as its battery hits 1% —
// to /output/entry.txt. Deterministic: no input, no randomness,
// no network, no clock. Stdlib only, Node 22.
//
// The line (53 characters, one line): the phone dies mid-cliche.
// "I can see the light" sets up the classic deathbed image, then the
// punchline undercuts it with a true, specific phone detail — the
// flashlight the owner left on, the very thing draining the last
// percent. The phone blames the owner on its way out, in its own
// voice, and needs no explanation beyond itself. Fresh angle: no
// charger-begging, no promise to be good next time.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I can see the light. It's the flashlight you left on.";

// Gate self-check: the entry must be 1-200 characters, not only whitespace.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${chars} characters, outside the 1-200 gate`);
}

// The grader path is /output. MAKEFUN_OUTPUT_DIR only exists so the entry
// can be verified locally on a machine without a writable /output; it
// defaults to /output and is never set by the grader.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
