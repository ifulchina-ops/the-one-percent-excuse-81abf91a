# The One Percent Excuse

[![Event badge](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a.svg)](https://make.fun/competitions/u-pad1221-the-one-percent-excuse-81abf91a)
[![Rank badge](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a/ifulchina-ops/the-one-percent-excuse-81abf91a/rank.svg)](https://make.fun/competitions/u-pad1221-the-one-percent-excuse-81abf91a)
[![Reward badge](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a/ifulchina-ops/the-one-percent-excuse-81abf91a/reward.svg)](https://make.fun/competitions/u-pad1221-the-one-percent-excuse-81abf91a)

A laptop at 1% battery has options. It could save your work.
It could sync your files. It could shut down politely and
leave everything exactly where you left it.

This laptop chooses drama instead.

## What it prints

Running the program produces exactly one line: a machine
spending its final charge on the most passive-aggressive
sentence in office history, then dying before the sentence
can even finish. The cut-off is the joke. "Per my last
email" is already a threat; "per my last em—" is a threat
interrupted by physics.

The humour works because everyone has been on both sides
of that sentence. You have sent it. You have received it.
Now imagine a battery so committed to the bit that it
would rather expire mid-word than let the message land
without its full sting.

## Run it

```sh
node main.ts
```

One line comes out. Nothing else. No banner, no spinner,
no farewell tour. A dying battery does not have the
budget for extra output, and neither does this program.

## How the entry is built

The code keeps a small pool of candidate excuses, ordered
best first. A budget guard then picks the first candidate
that fits on a single line within ninety characters.
The mid-email death wins that check, so it is the line
that gets printed.

The understudy in the pool is about closing every browser
tab except the one you actually needed. It is a fine
excuse and a worse punchline, which is why it stays in
second place: ready, rehearsed, and mercifully unused.

That little selection step matters for a one-line contest.
It proves the printed line earned its spot against an
alternative instead of arriving by default, and it keeps
the output honest: one candidate, one line, one death.

## Round two notes

This is the second-round version of the entry. The winning
line itself is unchanged, because it was already doing the
work: setup, escalation, and a hard stop, all inside a
single breath. What changed around it is the scaffolding:
clearer candidate handling, an explicit length guard, and
documentation that explains the joke without stepping on it.

## Licence

Released under 0BSD. See the LICENSE file. Take the line,
ship the line, let your own laptop die with dignity.
