# bangs window

Manage the window containing a target. A window action may affect every tab in that window.

```bash
bangs window --help
```



## Reference



| Command | Access | Purpose |
| --- | --- | --- |
| [`window`](../../../reference/window.md#bangs-window) | See help | Manage the entire window containing TARGET, including all its tabs. Use exact targets from bangs ps. |
| [`window close`](../../../reference/window.md#bangs-window-close) | See help | "TARGET" — Close the entire window and all its tabs. |
| [`window focus`](../../../reference/window.md#bangs-window-focus) | See help | "TARGET" — Show the window, bring it forward, and focus the selected target; preserve maximization. |
| [`window maximize`](../../../reference/window.md#bangs-window-maximize) | See help | "TARGET" — Show and maximize the entire window. |
| [`window minimize`](../../../reference/window.md#bangs-window-minimize) | See help | "TARGET" — Minimize the entire window. |
| [`window move`](../../../reference/window.md#bangs-window-move) | See help | "TARGET" X Y — Move the restored window to X Y, preserving its normal size. |
| [`window resize`](../../../reference/window.md#bangs-window-resize) | See help | "TARGET" WIDTH HEIGHT — Resize the restored outer frame to WIDTH HEIGHT, preserving its normal position. |
| [`window restore`](../../../reference/window.md#bangs-window-restore) | See help | "TARGET" — Show the window at its normal size and position. |
