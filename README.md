[![make.fun · u-pad1221-the-one-percent-excuse-81abf91a](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-one-percent-excuse-81abf91a)
[![rank](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a/ifulchina-ops/the-one-percent-excuse-81abf91a/rank.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-one-percent-excuse-81abf91a)
[![reward](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a/ifulchina-ops/the-one-percent-excuse-81abf91a/reward.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-one-percent-excuse-81abf91a)

# The One Percent Excuse

A tiny, deterministic Node program that writes one line to `/output/entry.txt`: the funniest excuse a laptop gives for dying at 1% battery. The entry is a single sentence in the laptop's own voice — petty, perfectly timed, and delivered in one breath. Every run writes the exact same 72 characters plus a newline, so the output is stable and easy to verify.

> I timed my 1% battery death for the moment you finally sat down to work.

## Concept

Most 1% jokes blame the charger, the unsaved document, or a surprise update. This line takes a different angle: the laptop is not failing, it is *scheduling*. It has watched its owner procrastinate all day and chooses the exact moment work finally begins to die. The comedy is petty timing — the machine knows the user, owns its last percent, and spends it on spite.

## How the line was chosen

Fourteen candidates were drafted, then critiqued against the judge criteria: (1) clearly a laptop dying at 1%, (2) a real comic turn in one line, (3) the laptop talking, (4) one breath with no wasted words, (5) a fresh angle avoiding straight cable / save-your-work / update gags. The shortlist was a "47 tabs" retirement line, a fan breakup line, and a timing-sabotage line. The timing line won once "1% battery" was made explicit: it keeps the sabotage turn, stays in the laptop's voice, and fits one breath at 72 characters.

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
wc -m entry.txt       # 73: 72 characters + newline
```

The program validates the line against the entry gate (UTF-8, 1–200 characters, not only whitespace) before writing, and always writes the same single line followed by one newline, so repeated runs produce byte-identical output.

---

Built for [make.fun](https://make.fun/) — see the [bounty page](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a) for this entry.
