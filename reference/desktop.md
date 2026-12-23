# desktop · Bangstick CLI

[All commands](../docs/en/commands.md) · [한국어](../docs/ko/commands.md)

The blocks below describe syntax. Replace placeholders and check the installed help before running a command.


## bangs desktop



```text
Usage: bangs desktop <command>
Read or change desktop icon spacing, grid layout and labels; reset or undo layout settings. Changes persist across restarts; does not create, move or delete files.
Commands:
- `bangs desktop get` — Read current settings, supported fields, saved themes and the revision before editing.
- `bangs desktop reset --expected-revision N` — Reset this section only; never delete desktop files. User-locked fields are protected.
- `bangs desktop set --expected-revision N` — Apply a partial JSON object from --patch or --path (managed Desktop JSON file). Read get first. Validates and durably saves; capture Desktop to verify appearance.
- `bangs desktop undo --expected-revision N` — Restore the previous settings in this section without touching files or the other section.
```



## bangs desktop get



```text
Usage: bangs desktop get [--json JSON]
Read current settings, supported fields, saved themes and the revision before editing.
Options:
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs desktop reset



```text
Usage: bangs desktop reset --expected-revision N [--json JSON]
Reset this section only; never delete desktop files. User-locked fields are protected.
Options:
  --expected-revision N  >= 0
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs desktop set



```text
Usage: bangs desktop set [--patch JSON] [--path PATH] --expected-revision N [--json JSON]
Apply a partial JSON object from --patch or --path (managed Desktop JSON file). Read get first. Validates and durably saves; capture Desktop to verify appearance.
Options:
  --patch JSON  Partial settings object; field names and current values come from get.
  --path PATH  For set/save: JSON under /Users/Desktop or ~/Desktop, exclusive with --patch. For import-html: an HTML/HTM file under /Users or ~/ (for example ~/Desktop/background.html).
  --expected-revision N  >= 0
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs desktop undo



```text
Usage: bangs desktop undo --expected-revision N [--json JSON]
Restore the previous settings in this section without touching files or the other section.
Options:
  --expected-revision N  >= 0
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```
