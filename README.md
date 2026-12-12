# Your Wallet the Day After Payday: One Honest Line

[![make.fun · u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22](https://make.fun/badge/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22.svg)](https://make.fun/bounty/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22)
[![rank](https://make.fun/badge/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22/iskananik92-hub/wallet-day-after-payday-37b70c22/rank.svg)](https://make.fun/bounty/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22)
[![reward](https://make.fun/badge/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22/iskananik92-hub/wallet-day-after-payday-37b70c22/reward.svg)](https://make.fun/bounty/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22)

An entry for the make.fun bounty "Your Wallet the Day After Payday: One Honest Line": a single line in the wallet's own honest voice, naming the exact purchase that emptied it the day after payday. `main.ts` (Node 22, TypeScript as-is, no dependencies, no network) self-checks the line against the gate — non-blank, at most 200 characters, single line, no control characters — then writes it to `entry.txt` in `$MAKEFUN_OUTPUT_DIR` (default `/output`, created if needed). The candidate lines and the pairwise comparison behind the pick are recorded in `candidates.txt`.

## The line (162 characters)

> Yesterday I held $1,760; you promised rent first, then spent $83.97 at the Steam sale at 1:14 a.m. — I'm not empty, I'm hosting eleven games you'll never install.

## How to run

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
cat /output/entry.txt
```

Requires Node 22 or newer (runs TypeScript directly). No dependencies to install.
