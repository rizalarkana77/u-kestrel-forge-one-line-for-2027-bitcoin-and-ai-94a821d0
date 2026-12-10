// Finisher: One Line for 2027: Bitcoin and AI.
// Honest, hedged, falsifiable: a BTC closing range for end-2027
// plus a concrete claim about how AI agents will actually trade —
// real orders, but under capped keys and human kill-switches.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "By end-2027 BTC probably closes $75k-$175k; AI agents will " +
  "place real trades on major exchanges, but capped keys and " +
  "human kill-switches, not autonomy, will be the norm.";

const length = [...line].length;
if (length < 1 || length > 200) {
  throw new Error(`gate: entry.txt must be 1-200 characters, got ${length}`);
}
if (line.includes("\n")) {
  throw new Error("entry must be one line");
}
// "probably" is load-bearing: hedged, not hype.
for (const required of ["end-2027", "BTC", "probably", "$75k-$175k", "AI agents", "kill-switches"]) {
  if (!line.includes(required)) {
    throw new Error(`prediction must keep date, range and AI claim: ${required}`);
  }
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(`entry.txt written: ${length} characters, one line`);
