# script · Bangstick CLI

[All commands](../docs/en/commands.md) · [한국어](../docs/ko/commands.md)

The blocks below describe syntax. Replace placeholders and check the installed help before running a command.


## bangs script



```text
Usage: bangs script <command>
Filter or aggregate local text directly, no registration: bangs script data PATH --match TEXT --op count. See bangs script data --help.
For a new result file use bangs script export PATH --match TEXT --op count --out FILE instead. No overwrite.
Register only for repeat use; run saved scripts.
For reusable UI scripts: inspect -> use returned site-scoped action commands -> bangs script register --content -> bangs script run GROUP/NAME.
Rule-based IDs use site_18hex and are recomputed from current page and element conditions, not saved. They are reusable while those conditions match, not permanently guaranteed. Temporary act IDs are not reusable across restarts. No bind is required. Read `bangs script register --help` for a Bash example.
Creating a .sh file alone does not register it. When asked to add a reusable script, use `bangs script register` and confirm the returned registration before reporting completion.
Use `bangs script get GROUP/NAME` to read the stored path and revision. Use `bangs script remove GROUP/NAME --expected-revision REVISION` to delete its registration and internal source together; do not remove only the file.
Commands:
  bind        Save an inspected or captured action for reuse in Bash scripts without executing it.
  data        Read-only, no registration. To save a new file, use bangs script export PATH [options] --out FILE when available, never data --out or redirection.
Literal --match searches each line before projection. --op stats (default) reports lines and matches; count counts matching lines; sum adds numeric values; group counts distinct values. --field is 1-based, split by the literal --delimiter (tab by default; no CSV quoting). Missing fields and invalid numbers fail.
Use --op lines for selected values (LF separated), or --op text in a managed Bash pipeline for exact decoded text. Max output: 2 MiB UTF-8 in a pipe, 4000 characters outside. No silent clipping. Individual lines up to 2 Mi characters; group up to 1024 keys. Use pipefail and check status before saving. This scan pins a revision for edit, not a complete read for overwrite.
Examples:
bangs script data events.log --match ERROR --op count
bangs script data events.log --match ERROR --field 1 --delimiter '|' --op sum
bangs script data events.log --match ERROR --field 1 --delimiter '|' --op group
Use Bash only for unsupported transformations. Use bangs edit/write for file changes, not shell redirection.
  export      Use directly for a new result file; no registration or separate write. Same filters and aggregates as bangs script data --help (except text). Counts and sums have no trailing newline. Creates --out via verified bangs write; never overwrites. Example: bangs script export events.log --match ERROR --op count --out errors.txt
  get         Read a registered script's stored path, metadata, revision and run command without running it.
  list        List registered Bash script commands and their target associations.
  register    Register only, no execution. Supply --content or --path, not both.
Example: bangs script register hello --content 'printf hello' --description 'Print hello.' --kind site --reference https://example.com
Run: bangs script run example.com/hello
File: bangs script register count-errors --kind file --reference events.log --content 'bangs script data events.log --match ERROR --op count' --description 'Count errors.'
Run with the returned ID.
Parameters in order: [{"name":"QUERY"},{"name":"LIMIT","required":false}]. Optional last. Implement defaults and optional --help in Bash.
UI: --mode ui needs one target, e.g. --parameters-json '[{"name":"TARGET","target":true}]'. Only inspected site-scoped action IDs, never temporary IDs.
Update: bangs script get GROUP/NAME first; supply --expected-revision.
  remove      Remove one registered script and its internal .sh file. Read bangs script get GROUP/NAME first and supply its revision with --expected-revision. An updated registration is not removed. An already-missing source can be unregistered. Imported originals, associated sites/apps/files and shared action bindings are not deleted. Already-running script snapshots are not stopped. This deletion does not use a recycle bin.
  run         Run a registered script by GROUP/NAME with positional arguments through managed Bash. Everything after GROUP/NAME is passed as script arguments ($1, $2, ...). Use bangs script run GROUP/NAME --help only if the script implements --help. Missing or ambiguous names fail; inspect or open the intended target first for UI scripts. This command does not open or navigate a target.
```



## bangs script bind



```text
Usage: bangs script bind --target TARGET --action ACTION --name NAME [--scope SCOPE] [--json JSON]
Save an inspected or captured action for reuse in Bash scripts without executing it.
Options:
  --target TARGET  Exact running target returned by inspect or capture.
  --action ACTION  Exact action reference returned by inspect or capture.
  --name NAME  Unused persistent command name.
  --scope SCOPE  document|site  Exact document by default; site explicitly permits other pages of the same HTTP origin.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs script data



```text
Usage: bangs script data PATH [--op OP] [--match MATCH] [--field N] [--delimiter DELIMITER] [--revision REVISION] [--json JSON]
Read-only, no registration. To save a new file, use bangs script export PATH [options] --out FILE when available, never data --out or redirection.
Literal --match searches each line before projection. --op stats (default) reports lines and matches; count counts matching lines; sum adds numeric values; group counts distinct values. --field is 1-based, split by the literal --delimiter (tab by default; no CSV quoting). Missing fields and invalid numbers fail.
Use --op lines for selected values (LF separated), or --op text in a managed Bash pipeline for exact decoded text. Max output: 2 MiB UTF-8 in a pipe, 4000 characters outside. No silent clipping. Individual lines up to 2 Mi characters; group up to 1024 keys. Use pipefail and check status before saving. This scan pins a revision for edit, not a complete read for overwrite.
Examples:
bangs script data events.log --match ERROR --op count
bangs script data events.log --match ERROR --field 1 --delimiter '|' --op sum
bangs script data events.log --match ERROR --field 1 --delimiter '|' --op group
Use Bash only for unsupported transformations. Use bangs edit/write for file changes, not shell redirection.
Arguments:
  PATH  Local text file.
Options:
  --path PATH  Local text file.
  --op OP  stats|count|sum|group|lines|text
  --match MATCH  Case-sensitive literal substring.
  --field N  1..65536
  --delimiter DELIMITER
  --revision REVISION
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs script export



```text
Usage: bangs script export PATH [--op OP] [--match MATCH] [--field N] [--delimiter DELIMITER] [--revision REVISION] --out OUT [--json JSON]
Use directly for a new result file; no registration or separate write. Same filters and aggregates as bangs script data --help (except text). Counts and sums have no trailing newline. Creates --out via verified bangs write; never overwrites. Example: bangs script export events.log --match ERROR --op count --out errors.txt
Arguments:
  PATH  Local text file.
Options:
  --path PATH  Local text file.
  --op OP  stats|count|sum|group|lines
  --match MATCH  Case-sensitive literal substring.
  --field N  1..65536
  --delimiter DELIMITER
  --revision REVISION
  --out OUT  New destination; existing files are never replaced.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs script get



```text
Usage: bangs script get GROUP/NAME [--target TARGET] [--json JSON]
Read a registered script's stored path, metadata, revision and run command without running it.
Arguments:
  GROUP/NAME (or --name GROUP/NAME)  Registered GROUP/NAME returned by script list or registration.
Options:
  --target TARGET  Current inspect/open target to substitute for the positional parameter marked target=true.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs script list



```text
Usage: bangs script list [--json JSON]
List registered Bash script commands and their target associations.
Options:
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs script register



```text
Usage: bangs script register NAME [--path PATH] [--content CONTENT] --description DESCRIPTION [--mode MODE] [--parameters-json JSON] [--bindings-json JSON] --kind KIND --reference REFERENCE [--expected-revision REVISION] [--json JSON]
Register only, no execution. Supply --content or --path, not both.
Example: bangs script register hello --content 'printf hello' --description 'Print hello.' --kind site --reference https://example.com
Run: bangs script run example.com/hello
File: bangs script register count-errors --kind file --reference events.log --content 'bangs script data events.log --match ERROR --op count' --description 'Count errors.'
Run with the returned ID.
Parameters in order: [{"name":"QUERY"},{"name":"LIMIT","required":false}]. Optional last. Implement defaults and optional --help in Bash.
UI: --mode ui needs one target, e.g. --parameters-json '[{"name":"TARGET","target":true}]'. Only inspected site-scoped action IDs, never temporary IDs.
Update: bangs script get GROUP/NAME first; supply --expected-revision.
Arguments:
  NAME (or --name NAME)  Name within the target group: letters, digits, hyphens or underscores.
Options:
  --path PATH  Import a .sh file instead of --content.
  --content CONTENT  Bash source instead of --path.
  --description DESCRIPTION  One-line purpose.
  --mode MODE  shell|ui  shell (default) or ui; ui requires a target parameter.
  --parameters-json JSON  Ordered parameters as JSON; default [].
  --bindings-json JSON  Saved UI bindings: [{"app":"APP_ID","name":"BINDING"}]; default [].
  --kind KIND  site|app|file  Association kind: site, app, or file.
  --reference REFERENCE  Site origin, registered app ID or managed file path.
  --expected-revision REVISION  Current revision from script get; required for replacement.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs script remove



```text
Usage: bangs script remove GROUP/NAME --expected-revision REVISION [--json JSON]
Remove one registered script and its internal .sh file. Read bangs script get GROUP/NAME first and supply its revision with --expected-revision. An updated registration is not removed. An already-missing source can be unregistered. Imported originals, associated sites/apps/files and shared action bindings are not deleted. Already-running script snapshots are not stopped. This deletion does not use a recycle bin.
Arguments:
  GROUP/NAME (or --name GROUP/NAME)  Registered GROUP/NAME returned by script list or registration.
Options:
  --expected-revision REVISION  Current revision returned by script get. Required to avoid deleting an updated registration.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs script run



```text
Usage: bangs script run GROUP/NAME [ARG]
Run a registered script by GROUP/NAME with positional arguments through managed Bash. Everything after GROUP/NAME is passed as script arguments ($1, $2, ...). Use bangs script run GROUP/NAME --help only if the script implements --help. Missing or ambiguous names fail; inspect or open the intended target first for UI scripts. This command does not open or navigate a target.
Arguments:
  GROUP/NAME  Registered GROUP/NAME returned by script list or registration.
  ARG  Arguments passed unchanged to Bash as $1, $2, and so on.
```
