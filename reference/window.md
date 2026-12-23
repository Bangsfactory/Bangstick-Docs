# window · Bangstick CLI

[All commands](../docs/en/commands.md) · [한국어](../docs/ko/commands.md)

The blocks below describe syntax. Replace placeholders and check the installed help before running a command.


## bangs window



```text
Usage: bangs window <command>
Manage the entire window containing TARGET, including all its tabs. Use exact targets from bangs ps.
Commands set state; repeating them does not toggle it. Focus preserves maximization; restore returns to normal bounds.
Move/resize restore and show the window first. X/Y and outer-frame WIDTH/HEIGHT are logical pixels in the managed desktop work area (taskbar excluded). Keep the frame inside that area.
Existing bangs close still closes only the selected tab. No tab management or fullscreen commands are included.
Commands:
  close       "TARGET" — Close the entire window and all its tabs.
  focus       "TARGET" — Show the window, bring it forward, and focus the selected target; preserve maximization.
  maximize    "TARGET" — Show and maximize the entire window.
  minimize    "TARGET" — Minimize the entire window.
  move        "TARGET" X Y — Move the restored window to X Y, preserving its normal size.
  resize      "TARGET" WIDTH HEIGHT — Resize the restored outer frame to WIDTH HEIGHT, preserving its normal position.
  restore     "TARGET" — Show the window at its normal size and position.
```



## bangs window close



```text
Usage: bangs window close TARGET
"TARGET" — Close the entire window and all its tabs.
Arguments:
  TARGET  Exact running target from bangs ps; applies to its entire window, including all tabs.
```



## bangs window focus



```text
Usage: bangs window focus TARGET
"TARGET" — Show the window, bring it forward, and focus the selected target; preserve maximization.
Arguments:
  TARGET  Exact running target from bangs ps; applies to its entire window, including all tabs.
```



## bangs window maximize



```text
Usage: bangs window maximize TARGET
"TARGET" — Show and maximize the entire window.
Arguments:
  TARGET  Exact running target from bangs ps; applies to its entire window, including all tabs.
```



## bangs window minimize



```text
Usage: bangs window minimize TARGET
"TARGET" — Minimize the entire window.
Arguments:
  TARGET  Exact running target from bangs ps; applies to its entire window, including all tabs.
```



## bangs window move



```text
Usage: bangs window move TARGET X Y
"TARGET" X Y — Move the restored window to X Y, preserving its normal size.
Arguments:
  TARGET  Exact running target from bangs ps; applies to its entire window, including all tabs.
  X  Window position in logical pixels within the managed desktop work area.
  Y  Window position in logical pixels within the managed desktop work area.
```



## bangs window resize



```text
Usage: bangs window resize TARGET WIDTH HEIGHT
"TARGET" WIDTH HEIGHT — Resize the restored outer frame to WIDTH HEIGHT, preserving its normal position.
Arguments:
  TARGET  Exact running target from bangs ps; applies to its entire window, including all tabs.
  WIDTH  Outer window size in logical pixels; keep the frame inside the work area.
  HEIGHT  Outer window size in logical pixels; keep the frame inside the work area.
```



## bangs window restore



```text
Usage: bangs window restore TARGET
"TARGET" — Show the window at its normal size and position.
Arguments:
  TARGET  Exact running target from bangs ps; applies to its entire window, including all tabs.
```
