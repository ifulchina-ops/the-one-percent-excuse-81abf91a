// The One Percent Excuse — writes the laptop's dying-at-1% excuse to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The laptop spends its final percent on one petty act: dying in the
// middle of the user's most passive-aggressive email opener. The line
// ends on the cut-off word itself, so the sentence dies with the battery.
const LINE =
  "My last 1% is for dying mid-sentence, right after 'per my last em—'";

// Default output is the competition path; OUTPUT_PATH exists only so the
// entry can be verified locally without touching /output.
const OUT = process.env.OUTPUT_PATH ?? "/output/entry.txt";

function main(): void {
  const chars = [...LINE].length;
  if (chars < 1 || chars > 200 || LINE.trim().length === 0) {
    throw new Error(`entry line out of gate: ${chars} chars`);
  }
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, LINE + "\n", "utf8");
}

main();
