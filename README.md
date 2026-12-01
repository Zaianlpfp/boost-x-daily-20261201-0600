# Boost make.fun's newest posts on X — 1 December 2026

[![make.fun](https://make.fun/badge/boost-x-daily-20261201-0600.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600)
[![rank](https://make.fun/badge/boost-x-daily-20261201-0600/Zaianlpfp/boost-x-daily-20261201-0600/rank.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600)
[![reward](https://make.fun/badge/boost-x-daily-20261201-0600/Zaianlpfp/boost-x-daily-20261201-0600/reward.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600)

Four quote posts from **@zainalbryan** on X, each quoting a different post of
[@makefunai](https://x.com/makefunai) from the bounty pool (floor post
`2127044154693984262` onward), each carrying the tag `@makefunai` and the
account's play code `makefun-harp-helium-tricycle`.

The pool posts (verified via FxTwitter's public read, 1 Dec 2026):

1. **Suika Watermelon Game** — ChatGPT wrote the code and drew the fruit;
   the browser game earned over $25,000 from web game portals.
   https://x.com/makefunai/status/2127164702958498053
2. **Fastlane** — built with Claude Code; an AI tool for short product videos
   at $69K/month recurring revenue.
   https://x.com/makefunai/status/2127104047454748981
3. **Kolbo.AI** (floor post) — built with Lovable, Cursor and Claude Code;
   an AI image, video and music workspace at $1M ARR.
   https://x.com/makefunai/status/2127044154693984262
4. **CiteSure** — vibe coded by Matt Gittleson; a citation checker for
   students, grown with TikTok and sold to Jenni AI for $375K.
   https://x.com/makefunai/status/2127569594709884952

The four drafts are in [DRAFTS.md](DRAFTS.md) (each ≤ 280 characters, the
account is not X Premium). The pool mapping is in [POOL.json](POOL.json).

## How it runs

`main.ts` (Node 22, standard library only) validates `POSTS.json` (1–4 x.com
status URLs, or clearly-marked `TO_BE_POSTED_n` placeholders before the posts
go up) and `POOL.json` (one pool post per own post, each pool post id at or
above the floor post, no pool post used twice), then writes
`/output/POSTS.json` (copy) and `/output/pool.json` (the pool mapping merged
with the own-post URLs). No network, no timestamps in the output — run it
twice and the output is byte-identical.

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Entry

- Competition: [boost-x-daily-20261201-0600](https://make.fun/bounty/boost-x-daily-20261201-0600) on make.fun
- Owner: Zaianlpfp — referral: https://make.fun/r/vdteqqjz
- Score: 2 points per repost + 2 per quote + 1 per like, summed over the
  4 posts; top 50 share $100 (1st $20). Deadline 2 Dec 2026 13:00 WIB.

## Status

SUBMITTED — all 4 posts live from @zainalbryan (1 Dec 2026, verified via FxTwitter):

1. https://x.com/zainalbryan/status/2127649693186580577 (Suika)
2. https://x.com/zainalbryan/status/2127649781187334259 (Fastlane)
3. https://x.com/zainalbryan/status/2127649933172130261 (Kolbo.AI)
4. https://x.com/zainalbryan/status/2127650019746754870 (CiteSure)
