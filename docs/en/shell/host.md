# bangs host

Work with an authorized operating system window. Check available operations and window identity first.

```bash
bangs host --help
```



## Reference



| Command | Access | Purpose |
| --- | --- | --- |
| [`host`](../../../reference/host.md#bangs-host) | See help | Control external OS windows with bangs host first. Start with bangs host capabilities and bangs host ps. Use an official… |
| [`host act`](../../../reference/host.md#bangs-host-act) | See help | Execute an exact host act ID returned by bangs host inspect using existing UIA patterns. Quote text; '' clears. Use --args-json… |
| [`host capabilities`](../../../reference/host.md#bangs-host-capabilities) | See help | List supported operations and reasons for unavailable operations. --detail returns full JSON. |
| [`host capture`](../../../reference/host.md#bangs-host-capture) | See help | Capture OS monitors as separate images with a concise per-image reference. --monitor selects a returned monitor ID. Use… |
| [`host collapse`](../../../reference/host.md#bangs-host-collapse) | See help | Execute the element's collapse pattern. Actions may open windows. Never repeat an unknown mutation. |
| [`host expand`](../../../reference/host.md#bangs-host-expand) | See help | Execute the element's expand pattern. Actions may open windows. Never repeat an unknown mutation. |
| [`host get`](../../../reference/host.md#bangs-host-get) | See help | Read current element state and supported patterns. --detail returns full JSON including bounds and identifiers. |
| [`host input`](../../../reference/host.md#bangs-host-input) | See help | Send one batch to TARGET from bangs host ps. Same actions as bangs input: click, doubleclick, right, move, drag, scroll,… |
| [`host inspect`](../../../reference/host.md#bangs-host-inspect) | See help | Inspect host UIA controls. Default depth is 12 (maximum 12); default limit is 200 (maximum 500). Automatic focus is disabled.… |
| [`host invoke`](../../../reference/host.md#bangs-host-invoke) | See help | Execute the element's invoke pattern. Actions may open windows. Never repeat an unknown mutation. |
| [`host ps`](../../../reference/host.md#bangs-host-ps) | See help | List visible OS windows, including minimized windows: TARGET &#124; PID &#124; STATE &#124; TITLE. Use --detail (or --json) for full JSON… |
| [`host result`](../../../reference/host.md#bangs-host-result) | See help | Read a retained request result in this host session/scope without repeating input. |
| [`host scroll`](../../../reference/host.md#bangs-host-scroll) | See help | Scroll an accessible element by one small increment. |
| [`host select`](../../../reference/host.md#bangs-host-select) | See help | Execute the element's select pattern. Actions may open windows. Never repeat an unknown mutation. |
| [`host set-value`](../../../reference/host.md#bangs-host-set-value) | See help | Set a writable, non-password element value and read it back. |
| [`host toggle`](../../../reference/host.md#bangs-host-toggle) | See help | Set the desired toggle state and read it back. |
| [`host window`](../../../reference/host.md#bangs-host-window) | See help | Manage the target OS window. |
| [`host window focus`](../../../reference/host.md#bangs-host-window-focus) | See help | Request and check foreground focus. Capture again afterwards. |
