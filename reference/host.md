# host · Bangstick CLI

[All commands](../docs/en/commands.md) · [한국어](../docs/ko/commands.md)

The blocks below describe syntax. Replace placeholders and check the installed help before running a command.


## bangs host



```text
Usage: bangs host [--detail]
       bangs host <command>
Control external OS windows with bangs host first. Start with bangs host capabilities and bangs host ps. Use an official CLI/API/MCP only for operations bangs does not support. Use inspect/act for UIA controls, or capture/input for foreground interaction. Use bangs host COMMAND --help for syntax; --help --detail for the full overview.
Commands:
  act         Execute an exact host act ID returned by bangs host inspect using existing UIA patterns.
  capabilities  List supported operations and reasons for unavailable operations.
  capture     Capture OS monitors as separate images with a concise per-image reference.
  collapse    Execute the element's collapse pattern.
  expand      Execute the element's expand pattern.
  get         Read current element state and supported patterns.
  input       Send one batch to TARGET from bangs host ps.
  inspect     Inspect host UIA controls.
  invoke      Execute the element's invoke pattern.
  ps          List visible OS windows, including minimized windows: TARGET | PID | STATE | TITLE.
  result      Read a retained request result in this host session/scope without repeating input.
  scroll      Scroll an accessible element by one small increment.
  select      Execute the element's select pattern.
  set-value   Set a writable, non-password element value and read it back.
  toggle      Set the desired toggle state and read it back.
  window      Manage the target OS window.
Options:
  --detail
```



## bangs host act



```text
Usage: bangs host act ACT_ID [VALUE ...] --target TARGET [--args-json JSON] [--request-id ID] [--detail]
Execute an exact host act ID returned by bangs host inspect using existing UIA patterns. Quote text; '' clears. Use --args-json for named arguments, without positional values. Automatic focus is disabled. Only minimized Chromium windows may be temporarily recovered at a screen-edge pixel without activation, then restored. User interaction interrupts further work and restoration. An undispatched action with a captured baseline waits up to ten seconds for user activity, checking every second, then re-reads UIA and resumes once after a one-second quiet interval only if the target state still matches. Agent contention has a separate five-second wait and returns agent_busy. Continued user activity returns user_busy with the last observed reason; changed state returns element_changed. Inspect again before a later retry and use a new request ID. No physical-input fallback. Optional --request-id retains the existing host duplicate-request protection; otherwise a new ID is returned. Dispatched means sent, not verified complete. Never automatically repeat an unknown or dispatched mutation; inspect or read bangs host result --request-id ID.
Arguments:
  ACT_ID
  VALUE ...
Options:
  --target TARGET
  --args-json JSON
  --request-id ID
  --detail
```



## bangs host capabilities



```text
Usage: bangs host capabilities [--detail] [--json]
List supported operations and reasons for unavailable operations. --detail returns full JSON.
Options:
  --detail
  --json
```



## bangs host capture



```text
Usage: bangs host capture [--monitor ID] [--savepath PATH] [--request-id ID] [--detail] [--json]
Capture OS monitors as separate images with a concise per-image reference. --monitor selects a returned monitor ID. Use host_capture_ref with bangs host input. Focus before capture; recapture after input. --detail returns all metadata and coordinate mappings. Wayland may return a portal image without input coordinates.
Options:
  --monitor ID
  --savepath PATH  Save original PNG files; a folder is required for multiple monitors. Returns metadata without requiring image-model support.
  --request-id ID
  --detail
  --json
```



## bangs host collapse



```text
Usage: bangs host collapse TARGET ELEMENT --request-id ID [--detail] [--json]
Execute the element's collapse pattern. Actions may open windows. Never repeat an unknown mutation.
Arguments:
  TARGET
  ELEMENT
Options:
  --request-id ID
  --detail
  --json
```



## bangs host expand



```text
Usage: bangs host expand TARGET ELEMENT --request-id ID [--detail] [--json]
Execute the element's expand pattern. Actions may open windows. Never repeat an unknown mutation.
Arguments:
  TARGET
  ELEMENT
Options:
  --request-id ID
  --detail
  --json
```



## bangs host get



```text
Usage: bangs host get TARGET ELEMENT [--detail] [--json]
Read current element state and supported patterns. --detail returns full JSON including bounds and identifiers.
Arguments:
  TARGET
  ELEMENT
Options:
  --detail
  --json
```



## bangs host input



```text
Usage: bangs host input TARGET ACTIONS [--capture-ref REF] --request-id ID [--pixels] [--normalized] [--detail] [--json]
Send one batch to TARGET from bangs host ps. Same actions as bangs input: click, doubleclick, right, move, drag, scroll, mdown/mup, key, kdown/kup, hold, text, sleep. Separate actions with ';'. Coordinates default to 0..1000 across the capture; --pixels uses image pixels. Every mouse action requires --capture-ref. Validate all steps before input. On focus_changed, the target must be activated: bangs host window focus TARGET --request-id NEW_ID. Check success and capture again before planning remaining input. For other errors, follow the reported cause. Capture again before dependent actions. Never automatically repeat partial or unknown input.
Mouse (coordinates in the selected input mode):
  click X Y | doubleclick X Y | right X Y | move X Y
  scroll X Y DELTA_Y [DELTA_X]
  drag X1 Y1 X2 Y2
  mdown X Y | mup X Y
Keyboard:
  key KEY [KEY ...]
  kdown KEY | kup KEY | hold KEY DURATION
  text "TEXT"
Timing:
  sleep DURATION
Names and duration units are case-insensitive. Aliases: Esc=Escape, Control=Ctrl.
Scroll deltas are signed wheel ticks (-100..100): positive down/right, negative up/left.
One tick maps to 120 wheel units (120 CSS pixels in browser targets). Only X/Y are normalized.
'+' joins a chord, modifiers first; spaces separate sequential key presses.
key holds each key/chord for 50ms before release. Use hold for an explicit duration.
kdown/kup/hold accept one key, not a chord. Letter names do not imply Shift.
KEY is a key identifier. text inserts Unicode at the focused editable selection; fill targets a specific control.
Double-quote TEXT; use JSON escapes (\" \\ \n \t). Spaces, semicolons and literal newlines inside quotes are text.
Quote ACTIONS for Bash, e.g. bangs input "Browser/2" 'text "Hello"; key Enter'. Text is never executed as commands.
Release held keys/buttons before text. Input delivery alone does not prove that text was accepted; inspect the result.
Durations need a unit: 200ms or 1s. Sleep preserves held inputs and does not confirm readiness.
Pair mdown/kdown with releases in the same batch. Prefer drag/hold. Remaining inputs are released on exit.
Use a current observation of this target. Never use desktop coordinates.
Batch only actions with known inputs; observe again before choosing dependent actions.
Arguments:
  TARGET
  ACTIONS
Options:
  --capture-ref REF
  --request-id ID
  --pixels
  --normalized
  --detail
  --json
```



## bangs host inspect



```text
Usage: bangs host inspect [TARGET] [--depth N] [--limit N] [--snapshot SNAPSHOT_ID] [--action ACT_ID] [--page next|prev|N] [--max-chars N] [--focus] [--commands] [--detail]
Inspect host UIA controls. Default depth is 12 (maximum 12); default limit is 200 (maximum 500). Automatic focus is disabled. Only minimized Chromium windows may be temporarily recovered at a screen-edge pixel without activation, then restored. User interaction stops the current attempt and its automatic restoration. Before resuming, target activity is checked every second for up to ten seconds; a one-second quiet interval allows one fresh UIA attempt. Agent contention has a separate five-second wait and returns agent_busy. Continued user activity returns user_busy with the last observed reason; cancellation, missing windows and observation failures have separate codes. Returns act IDs and input schemas like bangs inspect. Use bangs host act ACT_ID [VALUE ...] --target TARGET. References expire after five minutes in this scope. --detail includes the bounded UIA tree and collection_message; --commands shows executable command templates. Depth, element and time limits return partial controls and do not establish provider readiness. Saved pages do not activate or refresh live state. Re-inspect after acting.
Arguments:
  TARGET (or --target TARGET)
Options:
  --depth N
  --limit N
  --snapshot SNAPSHOT_ID
  --action ACT_ID
  --page next|prev|N
  --max-chars N  1200..100000
  --focus  Compatibility option; automatic focus is always disabled. Explicit foreground control uses bangs host window focus.
  --commands
  --detail
```



## bangs host invoke



```text
Usage: bangs host invoke TARGET ELEMENT --request-id ID [--detail] [--json]
Execute the element's invoke pattern. Actions may open windows. Never repeat an unknown mutation.
Arguments:
  TARGET
  ELEMENT
Options:
  --request-id ID
  --detail
  --json
```



## bangs host ps



```text
Usage: bangs host ps [--detail] [--json]
List visible OS windows, including minimized windows: TARGET | PID | STATE | TITLE. Use --detail (or --json) for full JSON including bounds.
Options:
  --detail
  --json
```



## bangs host result



```text
Usage: bangs host result --request-id ID [--detail] [--json]
Read a retained request result in this host session/scope without repeating input.
Options:
  --request-id ID
  --detail
  --json
```



## bangs host scroll



```text
Usage: bangs host scroll TARGET ELEMENT [--vertical up|down] [--horizontal left|right] --request-id ID [--detail] [--json]
Scroll an accessible element by one small increment.
Arguments:
  TARGET
  ELEMENT
Options:
  --vertical up|down
  --horizontal left|right
  --request-id ID
  --detail
  --json
```



## bangs host select



```text
Usage: bangs host select TARGET ELEMENT --request-id ID [--detail] [--json]
Execute the element's select pattern. Actions may open windows. Never repeat an unknown mutation.
Arguments:
  TARGET
  ELEMENT
Options:
  --request-id ID
  --detail
  --json
```



## bangs host set-value



```text
Usage: bangs host set-value TARGET ELEMENT VALUE --request-id ID [--detail] [--json]
Set a writable, non-password element value and read it back.
Arguments:
  TARGET
  ELEMENT
  VALUE
Options:
  --request-id ID
  --detail
  --json
```



## bangs host toggle



```text
Usage: bangs host toggle TARGET ELEMENT --state on|off --request-id ID [--detail] [--json]
Set the desired toggle state and read it back.
Arguments:
  TARGET
  ELEMENT
Options:
  --state on|off
  --request-id ID
  --detail
  --json
```



## bangs host window



```text
Usage: bangs host window <command>
Manage the target OS window.
Commands:
  focus       Request and check foreground focus. Capture again afterwards.
```



## bangs host window focus



```text
Usage: bangs host window focus TARGET --request-id ID [--detail] [--json]
Request and check foreground focus. Capture again afterwards.
Arguments:
  TARGET
Options:
  --request-id ID
  --detail
  --json
```
