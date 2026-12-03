// One-percent excuse printer, second-round build.
// The laptop is at 1%. It does not spend that charge on saving,
// syncing, or saying goodbye properly. It spends it on theatre:
// one final corporate sentence, cut off at the exact moment
// the battery gives up.

const finalSentence: string =
  "My last 1% is for dying mid-sentence, right after 'per my last em—";

// Candidate pool, best first. The mid-email death stays on top;
// the browser-tab line is the understudy if the lead ever
// outgrows the one-line budget below.
const candidates: string[] = [
  finalSentence,
  "One percent left: just enough to close every tab except the one you actually needed.",
];

const MAX_CHARS = 90;

function fitsBudget(line: string): boolean {
  return line.length > 0 && line.length <= MAX_CHARS && !line.includes("\n");
}

function pickWinner(pool: string[]): string {
  const chosen = pool.find(fitsBudget);
  if (chosen === undefined) {
    throw new Error("no candidate fits the one-line budget");
  }
  return chosen;
}

function emit(line: string): void {
  process.stdout.write(line + "\n");
}

emit(pickWinner(candidates));
