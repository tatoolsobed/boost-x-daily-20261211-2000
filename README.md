# Boost X Daily — 11 December 2026

[![make.fun](https://make.fun/badge/boost-x-daily-20261211-2000.svg)](https://make.fun/bounty/boost-x-daily-20261211-2000)
[![Rank](https://make.fun/badge/boost-x-daily-20261211-2000/tatoolsobed/boost-x-daily-20261211-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261211-2000)
[![Reward](https://make.fun/badge/boost-x-daily-20261211-2000/tatoolsobed/boost-x-daily-20261211-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261211-2000)

Entry for the [make.fun](https://make.fun/bounty/boost-x-daily-20261211-2000) bounty "Boost make.fun's newest posts on X" (boost-x-daily-20261211-2000): four quote posts from [@ChangchangL3](https://x.com/ChangchangL3) boosting make.fun's newest posts on X. Referral code: c2znqw98 — https://make.fun/r/c2znqw98

## Files

- `main.ts` — entry program (Node 22, standard library only). It reads `POSTS.json`, checks it holds 1–4 well-formed X post addresses with no duplicate status id, and copies it byte-for-byte to the output directory.
- `POSTS.json` — the four quote posts (short format, one line).
- `LICENSE` — MIT.

## Test

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node --experimental-strip-types main.ts
```

Exits 0 and writes `out/POSTS.json` byte-identical to `POSTS.json` on success.
