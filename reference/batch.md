# batch · Bangstick CLI

[All commands](../docs/en/commands.md) · [한국어](../docs/ko/commands.md)

The blocks below describe syntax. Replace placeholders and check the installed help before running a command.


## bangs batch



```text
Usage: bangs batch COMMANDS [--json JSON]
Separate commands with ; or newlines. Run in order, stop on failure, and return per-command results.
Quote COMMANDS as one argument. Separators inside quotes are literal content. Each command starts in the original working directory with independent shell variables. Batch independent reads/counts together. Split dependencies and edits/writes. For unsupported steps needing shared variables, control flow or heredocs use one Bash script. Maximum 64 commands. Before execution, validate Bash syntax and literal commands against available Bangs schemas. Shell expressions and unavailable app schemas are deferred; preflight does not verify files, targets or runtime state. Results show bounded step output and outputRef for the full original; the final or failing step has a larger output budget. Per-command time limits still apply; the whole batch follows the caller's deadline and cancellation. By default earlier changes remain after failure; no rollback is provided by batch itself. Opted-in apps receive lifecycle events and may recover their own state; check lifecycle receipts. No cross-app atomic guarantee.
Example: bangs batch 'bangs app list; bangs ps'
Arguments:
  COMMANDS  Separate commands with ; or newlines. Run in order, stop on failure, and return per-command results.
Options:
  --commands COMMANDS  Separate commands with ; or newlines. Run in order, stop on failure, and return per-command results.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```
