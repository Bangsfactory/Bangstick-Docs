# studio-pdf · Bangstick CLI

[All commands](../docs/en/commands.md) · [한국어](../docs/ko/commands.md)

The blocks below describe syntax. Replace placeholders and check the installed help before running a command.


## bangs studio pdf info



```text
Usage: bangs studio pdf info [--target TARGET]
Access: [read]
Read the active Studio PDF name, page count, current visible page and byte size.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio pdf page text



```text
Usage: bangs studio pdf page text [--target TARGET] [--page <number>]
Access: [read]
Extract normalized text from one PDF page. If page is omitted, use the currently visible page.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --page  number — Optional 1-based PDF page number; defaults to the current visible page.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio pdf search



```text
Usage: bangs studio pdf search [--target TARGET] --query <value> [--limit <number>]
Access: [read]
Search normalized PDF text across pages and return bounded page/snippet matches.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --query  string; required — Literal text to search for.
  --limit  number — Optional result limit from 1 to 200; defaults to 50.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio pdf search 'QUERY'
```
