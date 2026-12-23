# open · Bangstick CLI

[All commands](../docs/en/commands.md) · [한국어](../docs/ko/commands.md)

The blocks below describe syntax. Replace placeholders and check the installed help before running a command.


## bangs open



```text
Usage: bangs open [REFERENCE] [--path PATH] [--url URL] [--json]
Open a registered application, managed path, or web URL.
Arguments:
  REFERENCE  Registered APP_ID, managed file/folder path, or HTTP(S) URL. With --path/--url, use APP_ID to choose the application.
Options:
  --path PATH  Managed file or folder to open. Cannot combine with --url.
  --url URL  HTTP(S) page to open; uses Browser when no application is supplied. Cannot combine with --path.
  --json  Return the open result as structured JSON; this flag does not accept a JSON value.
```
