[![make.fun · u-pad1221-the-one-percent-excuse-81abf91a](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-one-percent-excuse-81abf91a)
[![rank](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a/ifulchina-ops/the-one-percent-excuse-81abf91a/rank.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-one-percent-excuse-81abf91a)
[![reward](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a/ifulchina-ops/the-one-percent-excuse-81abf91a/reward.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-one-percent-excuse-81abf91a)

# The One Percent Excuse

A tiny, deterministic Node program that writes one line to `/output/entry.txt`: the funniest excuse a laptop gives for dying at 1% battery. The entry is a single line in the laptop's own voice — petty, specific, and delivered in one breath. Every run writes the exact same 67 characters plus a newline, so the output is stable and easy to verify.

> My last 1% is for dying mid-sentence, right after 'per my last em—'

## Concept

Most 1% jokes blame the charger, the unsaved document, or a surprise update. This line takes a different angle: the laptop spends its final percent on one act of spite — dying in the middle of the user's most passive-aggressive email opener. The comedy is enacted, not explained: the quoted sentence is cut off at "em—", so the line itself dies with the battery. The machine owns its last percent, chooses its moment, and takes the user's dignity with it.

## How the line was chosen

Twelve candidates were drafted for round 2, then judged pairwise against the round-1 entry and the published judge criteria: (1) clearly a laptop dying at 1%, (2) a real comic turn in one line, (3) the laptop talking, (4) one breath with no wasted words, (5) a fresh angle avoiding straight cable / save-your-work / update gags. The shortlist included a fan-loyalty line, a tabs-closing line, and this email cut-off line. The email line won on specificity (a quoted, universally known moment), laugh (the cut-off enacts the death), freshness (no cable, save, or update gag), and tightness (67 characters, one breath). It was then tightened once more — dropping the final period so the line ends on the dying word itself.

## Run it

Requires Node.js with TypeScript support (Node 22+ type stripping, or compile with `tsc` first):

```sh
node main.ts
cat /output/entry.txt
```

To verify locally without writing to `/output`, override the path — the written bytes are identical:

```sh
OUTPUT_PATH=./entry.txt node main.ts
sha256sum entry.txt   # stable across runs
wc -m entry.txt       # 68: 67 characters + newline
```

The program validates the line against the entry gate (UTF-8, 1–200 characters, not only whitespace) before writing, and always writes the same single line followed by one newline, so repeated runs produce byte-identical output.

---

Built for [make.fun](https://make.fun/) — see the [bounty page](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a) for this entry.
