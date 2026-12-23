# act · Bangstick CLI

[All commands](../docs/en/commands.md) · [한국어](../docs/ko/commands.md)

The blocks below describe syntax. Replace placeholders and check the installed help before running a command.


## bangs act



```text
Usage: bangs act ACT_ID [VALUE ...] [--args-json JSON] [--path PATH] [--app APP_ID] [--target TARGET] [--max-chars N] [--detail]
Execute an exact action ID returned by inspect: bangs act ACT_ID [VALUE ...] --target TARGET. Copy ACT_ID exactly, including the act prefix (act42, not 42). input(TEXT) sets the field to the supplied text. Supply space-separated values in the displayed argument order; omit only trailing optional values. Quote text, including empty text ("") to clear a field. For leading '-' values, place target/options before '--', then ACT_ID and values. Examples: bangs act act42 "TEXT" --target Browser/4; bangs act act43 Ctrl+Enter --target Browser/4. Key actions accept Enter, Escape, Tab, ArrowUp, ArrowDown, ArrowLeft, ArrowRight with Ctrl/Alt/Shift/Meta prefixes. These are element-scoped DOM events, not OS keys. For object/array arguments use --args-json; for file/image paste use --path. Do not mix positional values with --args-json or --path. Re-inspect after acting; use capture to verify the visible outcome.
Arguments:
  ACT_ID  Exact action ID returned by inspect for this target.
  VALUE ...  Arguments in the inspected schema's order. Quote text; omit values for argument-free actions.
Options:
  --args-json JSON  Pass an argument object matching the inspected schema, including object/array values. Example: bangs act ACT_ID --args-json '{"items":[]}' --target TARGET. Cannot combine with positional values or --path.
  --path PATH  Paste UTF-8 text or PNG/JPEG/GIF/BMP file (max 16 MiB) via system clipboard. Example: bangs act ACT_ID --path PATH --target TARGET. Requires --target and an editable ACT_ID from inspect. Validate and focus without clearing/selecting contents, then paste. Replaces clipboard; image paste requires destination support and is not a general file upload. Inspect afterward. Cannot combine with --args-json or positional values. For existing focus instead, use bangs input paste TARGET --path PATH.
  --app APP_ID  Registered application containing the inspected action.
  --instance, --target TARGET  Exact running target used to obtain ACT_ID; choose it from bangs ps.
  --max-chars N  Limit returned execution details to 256..100000 characters.
  --detail  Return the existing structured execution result instead of compact output. Do not repeat an action to view its details; read the saved result.
```
