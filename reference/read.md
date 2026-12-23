# read · Bangstick CLI

[All commands](../docs/en/commands.md) · [한국어](../docs/ko/commands.md)

The blocks below describe syntax. Replace placeholders and check the installed help before running a command.


## bangs read



```text
Usage: bangs read PATH [--offset N] [--cursor N] [--limit N] [--compact] [--tail N] [--match MATCH] [--matches MATCHES] [--context N] [--symbol SYMBOL] [--changed] [--revision REVISION] [--json JSON]
Read known text, images, current-session artifact:// paths, or saved research:// web evidence. Use read instead of shell cat or sed when examining content.
Arguments:
  PATH  File or returned art:ID (output), hist:ID, web:ID or ref:ID.
Options:
  --path PATH  File or returned art:ID (output), hist:ID, web:ID or ref:ID.
  --offset N  1-based line; excludes cursor. Use cursor for stored outputs.
  --cursor N  0-based character in text or references; excludes offset.
  --limit N  Characters with cursor/stored output, else lines. Follow returned continuation.
  --compact  Short header + continuation. Default with match.
  --tail N  Last 1..2000 lines. Page by cursor.
  --match MATCH  Numbered literal matches. Page by cursor.
  --matches MATCHES  JSON array: 1..8 literals. Unique lines in source order.
  --context N  0..100 lines either side of matches.
  --symbol SYMBOL  Unique JS declaration/method name (max 2 MiB).
  --changed  Diff vs last full read this run (max 2 MiB).
  --revision REVISION  Previous page revision. Restart without it on change.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```
