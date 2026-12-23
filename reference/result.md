# result · Bangstick CLI

[All commands](../docs/en/commands.md) · [한국어](../docs/ko/commands.md)

The blocks below describe syntax. Replace placeholders and check the installed help before running a command.


## bangs result



```text
Usage: bangs result --action-id ACTION_ID [--max-chars N]
Read the retained result of a registered app invocation by its exact action_id. Never executes or retries the original action; results are current-host-session only.
Options:
  --action-id ACTION_ID  Exact action_id returned by the earlier app invocation in this host session.
  --max-chars N  Limit retained-result output to 256..100000 characters; never reruns the action.
```
