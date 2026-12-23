# call · Bangstick CLI

[All commands](../docs/en/commands.md) · [한국어](../docs/ko/commands.md)

The blocks below describe syntax. Replace placeholders and check the installed help before running a command.


## bangs call



```text
Usage: bangs call FUNCTION_ID --app APP_ID [--arg KEY=VALUE] [--json JSON]
Invoke an application function by its exact function ID.
Arguments:
  FUNCTION_ID  Exact function ID from bangs APP_ID cmd list; this may differ from its CLI command name.
Options:
  --app APP_ID  Registered application ID or unambiguous alias that owns the function.
  --arg KEY=VALUE  Add one named argument; repeat for other keys. JSON literals retain their type; other values are text. Duplicate keys, including keys in --json, are rejected.
  --json JSON  Input argument object, e.g. '{"path":"/Users/example.txt"}'. This accepts JSON input; it does not select JSON output.
```
