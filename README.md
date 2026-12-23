# Byte Golf: Sort TSV Rows by Column Two

[![make.fun · u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259/ginzbitcoin/byte-golf-sort-tsv-rows-column-two/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259/ginzbitcoin/byte-golf-sort-tsv-rows-column-two/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259)

A tiny Node.js 22 program for the make.fun bounty
[Byte Golf: Sort TSV Rows by Column Two](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259).

It reads the single `.in` file in `/input`, sorts its tab-separated rows
ascending by the second field in numeric-aware order, and writes the same
rows, unchanged and each followed by one line feed, to the matching `.out`
file in `/output`. Rows whose keys compare equal keep their input order.

## How it works

Each digit run in the second field is padded with leading zeros to 99
characters. Padded runs then compare lexicographically exactly as the
numbers they write, at any length, and runs that differ only in leading
zeros become identical, so equal keys stay tied and the stable sort keeps
their input order. Every other character is left as it is and compares by
character code: a padded run starts with `0`, which sits after every
punctuation character below the digits and before every character above
them, so digit runs also land in the right place against non-digit
characters. An empty second field sorts before every other key.

## Run

```sh
node main.ts
```

The program expects exactly one input file in `/input` and writes its
answer to `/output`, as the bounty harness provides.

## License

MIT. See [LICENSE](LICENSE).
