# cp · Bangstick CLI

[All commands](../docs/en/commands.md) · [한국어](../docs/ko/commands.md)

The blocks below describe syntax. Replace placeholders and check the installed help before running a command.


## bangs cp



```text
Usage: bangs cp REF PATH [--json JSON]
Save captured text or an imported attachment identified by REF directly to PATH, preserving text or bytes without rewriting. Creates or replaces the destination file; not ordinary filesystem-to-filesystem copying.
Arguments:
  REF  Returned ref identifying one captured text source or imported attachment. Copies attachment bytes unchanged. Research bundles and history records are not individual source content.
  PATH  Destination file, including its name. Creates or replaces the file; the parent directory must already exist.
Options:
  --source REF  Returned ref identifying one captured text source or imported attachment. Copies attachment bytes unchanged. Research bundles and history records are not individual source content.
  --path PATH  Destination file, including its name. Creates or replaces the file; the parent directory must already exist.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```
