# Boost X Daily — 11 December 2026

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261211-2000.svg)](https://make.fun/bounty/boost-x-daily-20261211-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261211-2000/tatoolsobed/boost-x-daily-20261211-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261211-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261211-2000/tatoolsobed/boost-x-daily-20261211-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261211-2000)

Entry for the make.fun bounty "Boost make.fun's newest posts on X"
(`boost-x-daily-20261211-2000`): four quote posts from @ChangchangL3, each
answering a different @makefunai pool post. Referral code `c2znqw98`:
https://make.fun/r/c2znqw98

## Files

- `main.ts` — Node 22, standard library only. Reads `POSTS.json` from
  `MAKEFUN_BOT_DIR` (default `/bot`), validates that it holds 1–4 well-formed
  X post addresses with no duplicate status id, then copies the file
  byte-for-byte into `MAKEFUN_OUTPUT_DIR` (default `/output`).
- `POSTS.json` — the four quote posts, in short one-line format.
- `LICENSE` — MIT.

## Test

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node --experimental-strip-types main.ts
```

Exits 0 on success and writes `out/POSTS.json` byte-identical to `POSTS.json`.
