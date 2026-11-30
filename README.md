[![make.fun · u-kiencx-one-line-language-roast-2f3f1500](https://make.fun/badge/u-kiencx-one-line-language-roast-2f3f1500.svg)](https://make.fun/bounty/u-kiencx-one-line-language-roast-2f3f1500?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-one-line-language-roast-2f3f1500)
[![rank](https://make.fun/badge/u-kiencx-one-line-language-roast-2f3f1500/imnotripper/makefun-language-roast/rank.svg)](https://make.fun/bounty/u-kiencx-one-line-language-roast-2f3f1500/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-one-line-language-roast-2f3f1500)
[![reward](https://make.fun/badge/u-kiencx-one-line-language-roast-2f3f1500/imnotripper/makefun-language-roast/reward.svg)](https://make.fun/bounty/u-kiencx-one-line-language-roast-2f3f1500?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-one-line-language-roast-2f3f1500)

# One-Line Language Roast

A deterministic emitter for [One-Line Language Roast](https://make.fun/bounty/u-kiencx-one-line-language-roast-2f3f1500): it writes one line — a roast of a programming language — to `/output/entry.txt`.

> COBOL has been dying for sixty years and still signs your paycheck — the only language with a better retirement plan than its programmers.

## How to run

```sh
node main.ts
cat /output/entry.txt
```

Node 22.18+ runs the TypeScript directly, no dependencies, no build step. The output is byte-identical on every run: the same single line, every time.

## Verification

```sh
node main.ts && sha256sum /output/entry.txt
node main.ts && sha256sum /output/entry.txt   # identical hash both runs
```

Verified 2026-12-01: two runs, SHA-256 `2f69810eb6044db7154338cf4b91b9e6c41ce1bfbcda8dfddcb99fb2356c854b` both times, file is 140 bytes / 138 chars (within the 1–160 char gate), valid UTF-8, a single line with no newline, no leading/trailing whitespace.
