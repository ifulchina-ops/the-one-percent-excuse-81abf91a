// The One Percent Excuse — the laptop's dying-at-1% excuse, written to
// /output/entry.txt for the program/v1 harness.
//
// The line: a laptop that warned its user at 20% and again at 10% spends
// its last percent returning the favour — going dark without a word, the
// same way its warnings were ignored. One breath, laptop's own voice, and
// the turn is the symmetry: two ignored warnings buy one ignored user.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "You ignored my 20% warning and my 10% warning — so at 1%, I'm returning the favor.";

// Gate guards: the competition accepts UTF-8 text of 1..200 characters,
// not only white space, on a single line. Fail loudly rather than write
// an artifact the gate would refuse.
if (!line || line.trim().length === 0) {
  throw new Error("entry line must not be empty");
}
if ([...line].length > 200) {
  throw new Error("entry line exceeds 200 characters");
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry line must be a single line");
}

// The grader reads /output/entry.txt; MAKEFUN_OUTPUT_DIR overrides the
// directory so the entry can also be exercised outside the sandbox.
const primaryDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(primaryDir, { recursive: true });
writeFileSync(primaryDir + "/entry.txt", line, "utf8");
if (primaryDir !== "/output") {
  try {
    mkdirSync("/output", { recursive: true });
    writeFileSync("/output/entry.txt", line, "utf8");
  } catch {
    // /output may be unwritable outside the grader; the primary write
    // above already succeeded, so this mirror is best-effort only.
  }
}
process.stdout.write(line + "\n");
