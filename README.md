# One-Line Memecoin Pitch

[![make.fun · u-ninetynine99-n-one-line-memecoin-pitch-49a12b45](https://make.fun/badge/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45.svg)](https://make.fun/bounty/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45)
[![rank](https://make.fun/badge/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45/1WEIpeng1/makefun-memecoin-pitch/rank.svg)](https://make.fun/bounty/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45/leaderboard)
[![reward](https://make.fun/badge/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45/1WEIpeng1/makefun-memecoin-pitch/reward.svg)](https://make.fun/bounty/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45)

A make.fun bounty entry for **"One-Line Memecoin Pitch"**
(`u-ninetynine99-n-one-line-memecoin-pitch-49a12b45`).

## The pitch

> RedStaplerCoin ($RED) is backed by the red stapler Milton took from Initech in 1999 — the only office supply with its own custody battle.

137 characters (limit 160). One deadpan sentence for a memecoin that does
not exist: a name that makes people smile, pitched with a completely
straight face. The coin is backed by a stolen red stapler with a custody
battle — a claim, a promise, and an Office Space nod, all in one line.
The name was checked against existing coins and against the other entries
in this bounty: no RedStaplerCoin exists, and no other entry uses it.

## How it works

`main.ts` is a pure-Node, deterministic, offline program with no dependencies
and no randomness. It writes the line above to `/output/entry.txt`
(`MAKEFUN_OUTPUT_DIR` overrides the output directory for local runs) and
verifies the round-trip, the 1–160 character gate, and the single-line rule
before exiting.

Run it locally:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/memecoin-pitch-run node --experimental-strip-types main.ts
```

## Competition

- Prize pool: $2.00 USDC (1st $1.00, 2nd $0.60, 3rd $0.40), entry free
- Entries close: 2026-12-09T00:00:00Z
- Judge: pairwise comparison — name and pitch belong together, joke lands on
  the first read, name quotable the next day, pitch reads like a real pitch
  with a claim or a promise, angle fresh
- Entry: https://make.fun/bounty/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45

## License

MIT — see `LICENSE`.
