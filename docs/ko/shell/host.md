# bangs host

허용된 운영체제 창을 조작합니다. 사용 가능한 작업과 대상 창부터 확인하세요.

```bash
bangs host --help
```



## 명령어 상세



| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`host`](../../../reference/host.md#bangs-host) | 도움말 확인 | Control external OS windows with bangs host first. Start with bangs host capabilities and bangs host ps. Use an official… |
| [`host act`](../../../reference/host.md#bangs-host-act) | 도움말 확인 | Execute an exact host act ID returned by bangs host inspect using existing UIA patterns. Quote text; '' clears. Use --args-json… |
| [`host capabilities`](../../../reference/host.md#bangs-host-capabilities) | 도움말 확인 | List supported operations and reasons for unavailable operations. --detail returns full JSON. |
| [`host capture`](../../../reference/host.md#bangs-host-capture) | 도움말 확인 | Capture OS monitors as separate images with a concise per-image reference. --monitor selects a returned monitor ID. Use… |
| [`host collapse`](../../../reference/host.md#bangs-host-collapse) | 도움말 확인 | Execute the element's collapse pattern. Actions may open windows. Never repeat an unknown mutation. |
| [`host expand`](../../../reference/host.md#bangs-host-expand) | 도움말 확인 | Execute the element's expand pattern. Actions may open windows. Never repeat an unknown mutation. |
| [`host get`](../../../reference/host.md#bangs-host-get) | 도움말 확인 | Read current element state and supported patterns. --detail returns full JSON including bounds and identifiers. |
| [`host input`](../../../reference/host.md#bangs-host-input) | 도움말 확인 | Send one batch to TARGET from bangs host ps. Same actions as bangs input: click, doubleclick, right, move, drag, scroll,… |
| [`host inspect`](../../../reference/host.md#bangs-host-inspect) | 도움말 확인 | Inspect host UIA controls. Default depth is 12 (maximum 12); default limit is 200 (maximum 500). Automatic focus is disabled.… |
| [`host invoke`](../../../reference/host.md#bangs-host-invoke) | 도움말 확인 | Execute the element's invoke pattern. Actions may open windows. Never repeat an unknown mutation. |
| [`host ps`](../../../reference/host.md#bangs-host-ps) | 도움말 확인 | List visible OS windows, including minimized windows: TARGET &#124; PID &#124; STATE &#124; TITLE. Use --detail (or --json) for full JSON… |
| [`host result`](../../../reference/host.md#bangs-host-result) | 도움말 확인 | Read a retained request result in this host session/scope without repeating input. |
| [`host scroll`](../../../reference/host.md#bangs-host-scroll) | 도움말 확인 | Scroll an accessible element by one small increment. |
| [`host select`](../../../reference/host.md#bangs-host-select) | 도움말 확인 | Execute the element's select pattern. Actions may open windows. Never repeat an unknown mutation. |
| [`host set-value`](../../../reference/host.md#bangs-host-set-value) | 도움말 확인 | Set a writable, non-password element value and read it back. |
| [`host toggle`](../../../reference/host.md#bangs-host-toggle) | 도움말 확인 | Set the desired toggle state and read it back. |
| [`host window`](../../../reference/host.md#bangs-host-window) | 도움말 확인 | Manage the target OS window. |
| [`host window focus`](../../../reference/host.md#bangs-host-window-focus) | 도움말 확인 | Request and check foreground focus. Capture again afterwards. |
