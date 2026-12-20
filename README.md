[![make.fun · u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![rank](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/tungviperls-rgb/csv-dedupe-sprint-v7/rank.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![reward](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/tungviperls-rgb/csv-dedupe-sprint-v7/reward.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)

# CSV Dedupe Sprint v7

Fast exact-duplicate row removal for CSV files in Node, in under 1000 characters of `main.mjs`.

It reads every `*.in` file from `MAKEFUN_INPUT_DIR` (default `/input`) and writes the matching `*.out` file to `MAKEFUN_OUTPUT_DIR` (default `/output`); with no input files it reads stdin and writes stdout. The header is emitted once verbatim, duplicate data lines are dropped keeping the first occurrence and original order, one trailing blank line is ignored, and every output line ends with a newline.

Technique: word-at-a-time djb2-style hashing over the raw buffer, an interleaved open-addressing hash table (8 bytes per slot: hash + offset) sized from the input length with a restart at double capacity if the load factor gets high, byte-exact verification on hash hits, and segment-copy output (kept runs are sliced once, never rebuilt line by line).

## Run it

```sh
node main.mjs
```

Bounty: https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96
