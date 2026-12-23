# edit · Bangstick CLI

[All commands](../docs/en/commands.md) · [한국어](../docs/ko/commands.md)

The blocks below describe syntax. Replace placeholders and check the installed help before running a command.


## bangs edit



```text
Usage: bangs edit PATH [--revision REVISION] [--compact] [--patch PATCH] [--old OLD_TEXT] [--new NEW_TEXT] [--json JSON]
Replace one unique exact text region in a file. The file is unchanged when the old text is missing or ambiguous.
Arguments:
  PATH  Absolute or workspace-relative file path.
Options:
  --path PATH  Absolute or workspace-relative file path.
  --revision REVISION  Expected file revision from read. Reject changes to a newer version.
  --compact  Short verified receipt without extra command suggestions.
  --patch PATCH  JSON array of {oldText,newText}. Match all blocks against the same version; no overlap.
  --old OLD_TEXT  Unique exact text to replace.
  --new NEW_TEXT  Replacement text; an empty string deletes the matched text.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```
