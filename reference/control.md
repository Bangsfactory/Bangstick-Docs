# control · Bangstick CLI

[All commands](../docs/en/commands.md) · [한국어](../docs/ko/commands.md)

The blocks below describe syntax. Replace placeholders and check the installed help before running a command.


## bangs control



```text
Usage: bangs control [TARGET] 'REQUEST' [--query 'TEXT' ['TEXT' ...]] [--timeout-seconds N] [--vision]
Quickly control a Bangstick browser or app window toward the user request and return the final screen. Requires a configured Decision model. Omit TARGET to open a new Browser and search the exact request. --query ranks actions and supplies the only allowed input texts: provide each complete string separately; strings are not generated or combined. Existing permissions apply. Examples: bangs control 'Open the Steam page'; bangs control 'Browser/5' 'Find Sonyshow information' --query 'Sonyshow'. Diagnostics: bangs control-result RESULT_ID.
Arguments:
  TARGET  Optional explicit target from bangs ps. Omit to create a new Browser and search the exact request.
  'REQUEST'  Original user request, including constraints. Completion is judged from this request and observed results.
Options:
  --query 'TEXT' ['TEXT' ...]  One or more texts: --query 'first' 'second'; repeatable. Ranks actions and supplies exact input choices: provide each complete input string separately; strings are not generated or combined. Only identified search fields auto-press Enter after verified fill; other fields need a separate submit action. Only external pages may search Google once using these texts. Omit to disable search recovery. Use --query=VALUE for leading '-'.
  --timeout-seconds N  1..120  Overall time budget in seconds; default 60, limited by caller timeout.
  --vision  Include a screenshot on every decision when supported. Image-unsupported Decision models automatically use inspect and disclose the change; unknown support is an error.
```
