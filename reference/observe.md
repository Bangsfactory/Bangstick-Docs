# observe · Bangstick CLI

[All commands](../docs/en/commands.md) · [한국어](../docs/ko/commands.md)

The blocks below describe syntax. Replace placeholders and check the installed help before running a command.


## bangs observe



```text
Usage: bangs observe <command>
Watch one Bangstick-managed window during repeated interactions, UI tests or waits for a visible change.
Use bangs inspect for UI text and controls, or bangs capture for a single visual check.

1. Run bangs ps and use the TARGET column (e.g. Browser/1), not the app name or a capture reference.
2. Run bangs observe start TARGET once, on its own. Keep the returned session as SESSION and frame as FRAME.
3. Immediately run next_command. Example: bangs observe next SESSION --after FRAME --timeout 10s.
   The start response contains the cursor. A batch also lists observation_cursors before its steps.
   Read recent_changes in order before the latest ui. These are sampled UI changes, not image bases.
   If changes_truncated is true, report a gap. Short changes between samples may be missed.
   Reuse SESSION and update FRAME from each result. After act, click or input, check any
   returned observation first. Request another update only if more evidence is needed.
4. Run bangs observe stop SESSION when finished. After 60 seconds idle, start a new session.

Read kind and ui before requesting more images. Image-capable models may receive pixels.
  full       Replace the previous image.
  delta      Apply each region's image_index at its x,y on base_frame in original pixels.
  state      Read the UI update and keep the last image.
  unchanged  The wait expired without a change. Verify the expected outcome before declaring completion.
If the base image is missing, run bangs observe next SESSION --full without --after.
If ui.status is awaiting_presentation, the window has not been shown yet. You can already
read its controls. Keep the session: the first available image will be a full frame.
In agent chat, open the live observation row to watch the same window. No new chat image is posted per frame.
Use inspect and act for controls. Observation images cannot authorize mouse input.
Commands:
  next        Wait for changes. State-only updates keep the previous image. Apply crops to base_frame. Pass --after with the latest result frame. Missing references or reported context compaction trigger a full refresh. Use --full if needed. Timeout does not indicate task completion.
  start       Return the initial view and a private session. Image-capable models receive pixels. Otherwise only UI state is observed. Expires after 60 seconds idle.
  stop        Stop this task's observation and release its baseline.
```



## bangs observe next



```text
Usage: bangs observe next SESSION [--after FRAME] [--timeout SECONDS] [--full]
Wait for changes. State-only updates keep the previous image. Apply crops to base_frame. Pass --after with the latest result frame. Missing references or reported context compaction trigger a full refresh. Use --full if needed. Timeout does not indicate task completion.
Arguments:
  SESSION
Options:
  --after FRAME  Latest positive frame number. A mismatch requests a fresh baseline.
  --timeout SECONDS  Wait 0..15 seconds (default 5). Use 0 to poll once.
  --full  Refresh the baseline if the previous image is unavailable. Omit --after.
```



## bangs observe start



```text
Usage: bangs observe start TARGET
Return the initial view and a private session. Image-capable models receive pixels. Otherwise only UI state is observed. Expires after 60 seconds idle.
Arguments:
  TARGET
```



## bangs observe stop



```text
Usage: bangs observe stop SESSION
Stop this task's observation and release its baseline.
Arguments:
  SESSION
```
