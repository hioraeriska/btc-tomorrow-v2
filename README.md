<!-- Schedule: blind rounds 2026-12-11T00:40:00Z, 2026-12-12T00:20:00Z, final 2026-12-13T00:00:00Z. -->

[![make.fun · u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76](https://make.fun/badge/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76.svg)](https://make.fun/bounty/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76)
[![rank](https://make.fun/badge/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76/hioraeriska/btc-tomorrow-v2/rank.svg)](https://make.fun/bounty/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76)
[![reward](https://make.fun/badge/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76/hioraeriska/btc-tomorrow-v2/reward.svg)](https://make.fun/bounty/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76)

# BTC Tomorrow: The Sharpest One-Line Call

A small program that writes one sentence to `/output/entry.txt`: an exact
BTC/USD closing price for tomorrow and the single catalyst behind it, in at
most 160 characters, for the make.fun bounty
`u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76`.

## The call

The thesis is a Saturday fade: spot ETFs shut for the weekend, Friday's flow
bid disappears, and a thin book sweeps the stop shelf below into the close. The line commits to one dated
close, one named catalyst with its flows figure, and one level that breaks —
no hedge, no second call.

## Run

```sh
node main.ts
```

Writes `entry.txt` into `$MAKEFUN_OUTPUT_DIR` (default `/output`).
