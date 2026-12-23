# mcp · Bangstick CLI

[All commands](../docs/en/commands.md) · [한국어](../docs/ko/commands.md)

The blocks below describe syntax. Replace placeholders and check the installed help before running a command.


## bangs mcp



```text
Usage: bangs mcp <command>
Register, list, authenticate, connect, refresh, disconnect or remove custom MCP tool-server connections. Prepared AppHub apps use AI Connect; service functions are under bangs APP_ID --help.
Commands:
  connect     Authenticate if needed, start/connect the registered MCP server and discover its tools.
  disconnect  Disable reconnect and release this connection; keep configuration and credentials unless --forget-auth.
  list        List saved MCP connections without contacting servers or starting processes; optionally filter by APP_ID.
  refresh     Refresh tools of an enabled connection; never repeats a tool call.
  register    Register a disabled MCP connection. Creates a screenless app if APP_ID is new; otherwise preserves the existing app. Connect explicitly to authenticate/start. --replace is required to replace a source; --title is only for a new app.
  remove      Disable and remove a saved connection, preserving application and user files.
```



## bangs mcp connect



```text
Usage: bangs mcp connect APP_ID [--source SOURCE]
Authenticate if needed, start/connect the registered MCP server and discover its tools.
Arguments:
  APP_ID
Options:
  --source SOURCE
```



## bangs mcp disconnect



```text
Usage: bangs mcp disconnect APP_ID [--source SOURCE] [--forget-auth]
Disable reconnect and release this connection; keep configuration and credentials unless --forget-auth.
Arguments:
  APP_ID
Options:
  --source SOURCE
  --forget-auth
```



## bangs mcp list



```text
Usage: bangs mcp list [APP_ID]
List saved MCP connections without contacting servers or starting processes; optionally filter by APP_ID.
Arguments:
  APP_ID
```



## bangs mcp refresh



```text
Usage: bangs mcp refresh APP_ID [--source SOURCE]
Refresh tools of an enabled connection; never repeats a tool call.
Arguments:
  APP_ID
Options:
  --source SOURCE
```



## bangs mcp register



```text
Usage: bangs mcp register APP_ID [EXECUTABLE [ARG...]] [--title TITLE] [--source SOURCE] [--url MCP_URL] [--stdio] [--from JSON_PATH] [--auth AUTH] [--cwd PATH] [--replace]
Register a disabled MCP connection. Creates a screenless app if APP_ID is new; otherwise preserves the existing app. Connect explicitly to authenticate/start. --replace is required to replace a source; --title is only for a new app.
Arguments:
  APP_ID
  EXECUTABLE [ARG...]
Options:
  --title TITLE
  --source SOURCE
  --url MCP_URL
  --stdio
  --from JSON_PATH
  --auth AUTH  none|oauth
  --cwd PATH
  --replace
```



## bangs mcp remove



```text
Usage: bangs mcp remove APP_ID [--source SOURCE]
Disable and remove a saved connection, preserving application and user files.
Arguments:
  APP_ID
Options:
  --source SOURCE
```
