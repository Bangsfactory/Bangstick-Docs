# bangs mcp

Manage tool server connections. Check the connected identity and discover the available commands again after authorization.

```bash
bangs mcp --help
```



## Reference



| Command | Access | Purpose |
| --- | --- | --- |
| [`mcp`](../../../reference/mcp.md#bangs-mcp) | See help | Register, list, authenticate, connect, refresh, disconnect or remove custom MCP tool-server connections. Prepared AppHub apps… |
| [`mcp connect`](../../../reference/mcp.md#bangs-mcp-connect) | See help | Authenticate if needed, start/connect the registered MCP server and discover its tools. |
| [`mcp disconnect`](../../../reference/mcp.md#bangs-mcp-disconnect) | See help | Disable reconnect and release this connection; keep configuration and credentials unless --forget-auth. |
| [`mcp list`](../../../reference/mcp.md#bangs-mcp-list) | See help | List saved MCP connections without contacting servers or starting processes; optionally filter by APP_ID. |
| [`mcp refresh`](../../../reference/mcp.md#bangs-mcp-refresh) | See help | Refresh tools of an enabled connection; never repeats a tool call. |
| [`mcp register`](../../../reference/mcp.md#bangs-mcp-register) | See help | Register a disabled MCP connection. Creates a screenless app if APP_ID is new; otherwise preserves the existing app. Connect… |
| [`mcp remove`](../../../reference/mcp.md#bangs-mcp-remove) | See help | Disable and remove a saved connection, preserving application and user files. |
