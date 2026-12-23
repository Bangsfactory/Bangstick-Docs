# studio-diagnostics · Bangstick CLI

[All commands](../docs/en/commands.md) · [한국어](../docs/ko/commands.md)

The blocks below describe syntax. Replace placeholders and check the installed help before running a command.


## bangs studio diagnostics



```text
Usage: bangs studio diagnostics [--target TARGET] [--limit <number>]
Access: [read]
Read bounded per-tab mode, open/cancel/rollback and reload events. No filenames, paths or document content. Use after unexpected Home transitions.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --limit  number — Newest events to return, integer 1..128; default 40.
  --json <object>  Use one JSON object instead of individual function arguments.
```
