# write · Bangstick CLI

[All commands](../docs/en/commands.md) · [한국어](../docs/ko/commands.md)

The blocks below describe syntax. Replace placeholders and check the installed help before running a command.


## bangs write



```text
Usage: bangs write PATH [--content CONTENT] [--from FROM] [--append] [--compact] [--overwrite] [--revision REVISION] [--json JSON]
Create a new file and parent directories. Prefer edit for existing files. For an intentional full rewrite, first read every page of the current version in this run, then set overwrite=true.
Arguments:
  PATH  Relative or absolute path.
Options:
  --path PATH  Relative or absolute path.
  --content CONTENT  Literal text. Use exactly one of content/from.
  --from FROM  Authorized complete text artifact (art:ID).
  --append  Verified append, not overwrite.
  --compact  Short verified receipt.
  --overwrite  Read all current pages this run first. Prefer edit.
  --revision REVISION  Read revision or missing for create-only.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```
