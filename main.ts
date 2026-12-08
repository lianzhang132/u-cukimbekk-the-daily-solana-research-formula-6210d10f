// The Daily Solana Research Formula
// A practical AI workflow for daily Solana market research and alerting.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const FORMULA =
  "Every morning at 08:00 UTC: pull SOL price and volume (Birdeye), new-token mints and top-holder moves (Helius), and social sentiment (X API) — score each token 0-100 on momentum, liquidity and holder-concentration change — alert only on score 70+ with $500k+ 24h volume, route to Telegram, dedupe by token plus signal for 24h, silence repeats until the score moves 10 points, and log every alert to a sheet for weekly review.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORMULA + "\n", "utf8");
chmodSync("/output/entry.txt", 0o644);
console.log(FORMULA);
