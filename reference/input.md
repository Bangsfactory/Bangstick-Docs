# input · Bangstick CLI

[All commands](../docs/en/commands.md) · [한국어](../docs/ko/commands.md)

The blocks below describe syntax. Replace placeholders and check the installed help before running a command.


## bangs input



```text
Usage: bangs input TARGET ACTIONS [--pixels] [--normalized] [--max-chars N] [--detail] [--help-full]
       bangs input <command>
Prefer a matching inspect action via bangs act. Otherwise confirm the intended field's focus before text or field keys; inspect does not focus it.
Mouse: click X Y | drag X1 Y1 X2 Y2. Capture first; default 0..1000 image coordinates.
Keyboard: key KEY [KEY ...] (50ms/chord) | hold KEY DURATION
Text: text "TEXT" inserts Unicode at focus; JSON escapes.
Keys: A-Z, 0-9, F1-F12, Ctrl/Shift/Alt/Meta; more: --help-full.
Timing: sleep DURATION (200ms or 1s). '+' chords; spaces sequence keys.
Example: bangs input "Browser/1" "click 500 500; sleep 200ms; key Enter".
Release held inputs; inspect afterward.
Commands:
  paste       Paste a text/image file at focus (16 MiB); replaces clipboard.
Arguments:
  TARGET  Exact running target from bangs ps.
  ACTIONS  Quoted actions separated by ';'.
Options:
  --target TARGET  Alternative to positional TARGET.
  --pixels  Target CSS pixels; excludes --normalized.
  --normalized  Default 0..1000 coordinates; excludes --pixels.
  --max-chars N  Output limit: 512..100000; default 12000.
  --detail  JSON result (--json alias); never replay input.
  --help-full  All keys and rules.
```



## bangs input paste



```text
Usage: bangs input paste TARGET --path PATH [--detail]
Paste a text/image file at focus (16 MiB); replaces clipboard.
Arguments:
  TARGET  Exact running target from bangs ps. Confirm the destination field is focused first.
Options:
  --target TARGET  Alternative to positional TARGET; both forms must match if supplied together.
  --path PATH  UTF-8 text or PNG/JPEG/GIF/BMP. Focus the field first; image paste requires destination support. To choose an editable field ID, use bangs act ACT_ID --path PATH --target TARGET instead.
  --detail  Return structured paste execution details. Do not repeat past input merely to view its result.
```
