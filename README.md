# Fastest CSV Dedupe Sprint in Node

[![make.fun](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![rank](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/meviusorg5799/csv-dedupe-sprint-20261217/rank.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![reward](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/meviusorg5799/csv-dedupe-sprint-20261217/reward.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)

Entry for the make.fun bounty **Fastest CSV Dedupe Sprint in Node**
(`u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96`).

`main.ts` (Node, standard library only, offline and deterministic) writes one
text to `entry.txt` in `$MAKEFUN_OUTPUT_DIR` (or `/output`): a short Node
program `main.mjs` that deduplicates a CSV file.

The embedded program:

- reads the `.in` file from `/input` and writes `/output/<id>.out`;
- prints the header once, unchanged, and never dedupes data rows against it;
- removes exact duplicate data rows, keeping the first occurrence in the
  original order, comparing rows as whole lines (quoted commas/newlines are
  not parsed);
- ignores a single trailing empty line, normalizes CRLF to LF, keeps blank
  lines in the middle as rows (deduped like any other line), and ends every
  output line with a newline;
- runs in a single pass with a `Set` of seen lines — O(n) time, one read and
  one write.

## License

MIT — see [LICENSE](LICENSE).
