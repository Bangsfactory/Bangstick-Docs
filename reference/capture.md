# capture · Bangstick CLI

[All commands](../docs/en/commands.md) · [한국어](../docs/ko/commands.md)

The blocks below describe syntax. Replace placeholders and check the installed help before running a command.


## bangs capture



```text
Usage: bangs capture [TARGET] [--desktop] [--app APP_ID] [--target TARGET] [--path PATH] [--region X,Y,WIDTH,HEIGHT] [--select] [--clipboard] [--scale 0.1..1] [--savepath PATH] [--request-id ID] [--wait MODE] [--json]
Capture a still image or read an existing image. By default, return the image to the model. Analyze the returned image directly. --savepath, --region, --select or --clipboard instead save a full-resolution PNG and return file metadata.
Arguments:
  TARGET  Existing image path or running target from bangs ps; omit for the managed Desktop. Use --path or --target if ambiguous. A missing file never falls back to capture.
Options:
  --desktop  Capture the full managed desktop. For external OS monitor images, use bangs host capture.
  --app APP_ID  Capture a running instance of this registered app.
  --instance, --target TARGET  Capture this exact running app target. Use a fresh capture_ref for coordinate clicks. For repeated checks, see bangs observe --help.
  --path PATH  Read an existing image without opening an app. Cannot combine with PNG-saving options.
  --region X,Y,WIDTH,HEIGHT  Save a physical virtual-desktop rectangle; X/Y may be negative. Coordinates are not app-relative or normalized. Screen Recorder is excluded.
  --select  Drag a screen rectangle on an interactive Windows host. Esc/right-click cancels without saving or changing the clipboard.
  --clipboard  Copy the saved image, not its path. Copy failure is reported without losing the PNG; omission leaves the clipboard unchanged.
  --scale 0.1..1  App/Desktop preview multiplier; default 0.5. For unclear text retry at original size with --scale 1; do not guess. Not for existing files or PNG saving. Click coordinates remain 0..1000.
  --savepath PATH  Destination .png or folder under /Users; no overwrite. Default /Users/Desktop/Captures/ with --region, --select or --clipboard.
  --request-id ID  Reuse only for an identical save retry; changed arguments require a new ID.
  --wait MODE  none|stable  App/Desktop capture: none (default) captures immediately; stable waits for the target's stable-state check.
  --json  Return structured image or saved-file metadata.
```
