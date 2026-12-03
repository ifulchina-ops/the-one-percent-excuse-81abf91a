// The One Percent Excuse — writes the laptop's dying-at-1% excuse to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "I timed my 1% battery death for the moment you finally sat down to work.";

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
