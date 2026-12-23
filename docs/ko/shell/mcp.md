# bangs mcp

도구 서버와 연결을 관리합니다. 인증 후 연결된 계정과 사용할 수 있는 명령을 확인하세요.

```bash
bangs mcp --help
```



## 명령어 상세



| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`mcp`](../../../reference/mcp.md#bangs-mcp) | 도움말 확인 | Register, list, authenticate, connect, refresh, disconnect or remove custom MCP tool-server connections. Prepared AppHub apps… |
| [`mcp connect`](../../../reference/mcp.md#bangs-mcp-connect) | 도움말 확인 | Authenticate if needed, start/connect the registered MCP server and discover its tools. |
| [`mcp disconnect`](../../../reference/mcp.md#bangs-mcp-disconnect) | 도움말 확인 | Disable reconnect and release this connection; keep configuration and credentials unless --forget-auth. |
| [`mcp list`](../../../reference/mcp.md#bangs-mcp-list) | 도움말 확인 | List saved MCP connections without contacting servers or starting processes; optionally filter by APP_ID. |
| [`mcp refresh`](../../../reference/mcp.md#bangs-mcp-refresh) | 도움말 확인 | Refresh tools of an enabled connection; never repeats a tool call. |
| [`mcp register`](../../../reference/mcp.md#bangs-mcp-register) | 도움말 확인 | Register a disabled MCP connection. Creates a screenless app if APP_ID is new; otherwise preserves the existing app. Connect… |
| [`mcp remove`](../../../reference/mcp.md#bangs-mcp-remove) | 도움말 확인 | Disable and remove a saved connection, preserving application and user files. |
