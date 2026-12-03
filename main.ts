import { mkdirSync, writeFileSync } from "node:fs";

const line = "My last 1% is for dying mid-sentence, right after 'per my last em—";

if (!line || line.trim().length === 0) {
  throw new Error("entry line must not be empty");
}
if ([...line].length > 200) {
  throw new Error("entry line exceeds 200 characters");
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry line must be a single line");
}

const primaryDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(primaryDir, { recursive: true });
writeFileSync(primaryDir + "/entry.txt", line, "utf8");
if (primaryDir !== "/output") {
  try {
    mkdirSync("/output", { recursive: true });
    writeFileSync("/output/entry.txt", line, "utf8");
  } catch {
    // /output may be unwritable outside the grader; primary write already succeeded.
  }
}
process.stdout.write(line + "\n");
