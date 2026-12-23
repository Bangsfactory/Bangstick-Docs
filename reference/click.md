# click · Bangstick CLI

[All commands](../docs/en/commands.md) · [한국어](../docs/ko/commands.md)

The blocks below describe syntax. Replace placeholders and check the installed help before running a command.


## bangs click



```text
Usage: bangs click --capture CAPTURE_REF --x X --y Y [--json]
Click the screen observed in a successful interactive capture. Use its exact capture_ref; X and Y are integers normalized from 0 to 1000 across the image (top-left 0,0; center 500,500), not pixel coordinates. Expired captures, navigation and viewport changes require a new capture; never guess a reference. Verify with the returned observation or inspect. Get a fresh capture before another coordinate click. File images and observation-only desktops are not clickable.
Options:
  --capture CAPTURE_REF  Exact capture_ref from a successful interactive bangs capture result.
  --x X  0..1000  Horizontal image coordinate: 0 is left and 1000 is right.
  --y Y  0..1000  Vertical image coordinate: 0 is top and 1000 is bottom.
  --json  Return the click result as structured JSON; never repeat a click to retrieve details.
```
