# The Daily Solana Research Formula

[![make.fun · u-cukimbekk-the-daily-solana-research-formula-6210d10f](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![rank](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/lianzhang132/u-cukimbekk-the-daily-solana-research-formula-6210d10f/rank.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![reward](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/lianzhang132/u-cukimbekk-the-daily-solana-research-formula-6210d10f/reward.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)

## The formula

> Every morning at 08:00 UTC: pull SOL price and volume (Birdeye), new-token mints and top-holder moves (Helius), and social sentiment (X API) — score each token 0-100 on momentum, liquidity and holder-concentration change — alert only on score 70+ with $500k+ 24h volume, route to Telegram, dedupe by token plus signal for 24h, silence repeats until the score moves 10 points, and log every alert to a sheet for weekly review.

## How it works

`main.ts` (Node 22, no dependencies) writes the one-line formula to `/output/entry.txt` and prints it. The formula names its data sources (Birdeye, Helius, X API), fixes the order of the daily checks, sets real thresholds (score 70+, $500k+ 24h volume), routes alerts to Telegram, and keeps them from repeating with a 24h dedupe plus a 10-point re-alert rule — a loop that survives a quiet Sunday as well as a violent one.
