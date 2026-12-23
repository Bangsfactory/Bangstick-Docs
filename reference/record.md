# record · Bangstick CLI

[All commands](../docs/en/commands.md) · [한국어](../docs/ko/commands.md)

The blocks below describe syntax. Replace placeholders and check the installed help before running a command.


## bangs record



```text
Usage: bangs record <command>
Record a monitor or area to MP4, or audio only to M4A (AAC). Window-only recording is not supported. Closing the recorder UI does not stop an active session. Use atlas for video/screen thumbnail sheets.
Commands:
  atlas       Sample a video or live monitor/region into PNG/JPEG pages and timestamp/coordinate JSON. Separate jobs; existing MP4 recording is unchanged.
  sources     List screen sources, audio_inputs microphone IDs and capabilities. For video choose recording=true; refresh after device/display changes.
  start       Start video with --source/--region, or use --media-type audio without a screen. Returns a recording ID; use status to confirm progress.
  status      Read session state without starting or stopping it. Only completed means the MP4 or M4A file is finalized.
  stop        Stop this session and finalize its MP4 or M4A. Safe to repeat; if finalization fails, keep the returned recovery file.
```



## bangs record atlas



```text
Usage: bangs record atlas <command>
Sample a video or live monitor/region into PNG/JPEG pages and timestamp/coordinate JSON. Separate jobs; existing MP4 recording is unchanged.
Commands:
  cancel      Discard this atlas before file commit. accepted=true is a request; poll status for cancelled. Commit cannot be cancelled.
  create      Queue an existing-video atlas via FFmpeg; return job_id, not completed output. No Studio window is required.
  start       Start periodic screen snapshots without recording MP4. Stops at count/duration or atlas stop; return job_id.
  status      Read this atlas job. Only state=completed confirms image pages and JSON are saved; failed/cancelled are final states.
  stop        Finish a live screen atlas with collected frames. Does not stop MP4 recording. Poll status for final output; safe to repeat.
```



## bangs record atlas cancel



```text
Usage: bangs record atlas cancel --job-id ID [--json]
Discard this atlas before file commit. accepted=true is a request; poll status for cancelled. Commit cannot be cancelled.
Options:
  --job-id ID  Exact job_id from record atlas create/start; not recording_id or a Studio atlas ID.
  --json  Return structured atlas state.
```



## bangs record atlas create



```text
Usage: bangs record atlas create --source VIDEO --output PATH [--count N] [--interval SECONDS] [--columns N] [--max-frames N] [--tile-width PIXELS] [--tile-height PIXELS] [--labels BOOL] [--request-id ID] [--json] [--start SECONDS] [--end SECONDS] [--crop X,Y,WIDTH,HEIGHT]
Queue an existing-video atlas via FFmpeg; return job_id, not completed output. No Studio window is required.
Options:
  --source VIDEO  Existing managed video file under /Users; read-only. Use Studio atlas for edited timelines.
  --output PATH  Managed .png/.jpg/.jpeg filename. Also writes .json; multiple pages use -001/-002. No overwrite.
  --count N  Uniform samples 1..512, default 16; exclusive with interval.
  --interval SECONDS  Source-time spacing 0.01..3600 seconds; exclusive with count. More than 512 samples is rejected.
  --columns N  1..8  Grid columns, default 4.
  --max-frames N  1..64  Maximum tiles PER IMAGE, default 16; additional tiles produce numbered pages.
  --tile-width PIXELS  80..960  Thumbnail width, default 320; keeps aspect ratio with padding.
  --tile-height PIXELS  40..960  Thumbnail height; omitted derives aspect ratio and caps at 720.
  --labels BOOL  true|false  Draw frame numbers and timestamps; default true. Use --labels=false to omit.
  --request-id ID  Reuse for identical start/create retry only. Read status after an uncertain response; session-scoped.
  --json  Return structured job receipt/state, not image attachments.
  --start SECONDS  Inclusive source time, default 0.
  --end SECONDS  Exclusive source time, default video duration.
  --crop X,Y,WIDTH,HEIGHT  Optional rectangle in displayed source-video pixels, after rotation; not screen coordinates.
```



## bangs record atlas start



```text
Usage: bangs record atlas start [--source SOURCE_ID] --output PATH [--count N] [--interval SECONDS] [--columns N] [--max-frames N] [--tile-width PIXELS] [--tile-height PIXELS] [--labels BOOL] [--request-id ID] [--json] [--region X,Y,WIDTH,HEIGHT] [--duration SECONDS]
Start periodic screen snapshots without recording MP4. Stops at count/duration or atlas stop; return job_id.
Options:
  --source SOURCE_ID  Monitor ID from record sources; required unless region is provided. No monitor is chosen implicitly.
  --output PATH  Managed .png/.jpg/.jpeg filename. Also writes .json; multiple pages use -001/-002. No overwrite.
  --count N  Maximum snapshots 1..512, default 16. May be combined with interval and duration.
  --interval SECONDS  Requested snapshot interval 0.1..3600 seconds, default 1. Actual capture times are recorded.
  --columns N  1..8  Grid columns, default 4.
  --max-frames N  1..64  Maximum tiles PER IMAGE, default 16; additional tiles produce numbered pages.
  --tile-width PIXELS  80..960  Thumbnail width, default 320; keeps aspect ratio with padding.
  --tile-height PIXELS  40..960  Thumbnail height; omitted derives aspect ratio and caps at 720.
  --labels BOOL  true|false  Draw frame numbers and timestamps; default true. Use --labels=false to omit.
  --request-id ID  Reuse for identical start/create retry only. Read status after an uncertain response; session-scoped.
  --json  Return structured job receipt/state, not image attachments.
  --region X,Y,WIDTH,HEIGHT  Physical pixels: source-local with source, otherwise signed virtual-desktop coordinates. Must fit one monitor.
  --duration SECONDS  Optional elapsed-time limit 0.1..86400. Stops at the first of duration, count, or atlas stop.
```



## bangs record atlas status



```text
Usage: bangs record atlas status --job-id ID [--json]
Read this atlas job. Only state=completed confirms image pages and JSON are saved; failed/cancelled are final states.
Options:
  --job-id ID  Exact job_id from record atlas create/start; not recording_id or a Studio atlas ID.
  --json  Return structured atlas state.
```



## bangs record atlas stop



```text
Usage: bangs record atlas stop --job-id ID [--json]
Finish a live screen atlas with collected frames. Does not stop MP4 recording. Poll status for final output; safe to repeat.
Options:
  --job-id ID  Exact job_id from record atlas create/start; not recording_id or a Studio atlas ID.
  --json  Return structured atlas state.
```



## bangs record sources



```text
Usage: bangs record sources [--json]
List screen sources, audio_inputs microphone IDs and capabilities. For video choose recording=true; refresh after device/display changes.
Options:
  --json  Return source IDs, audio_inputs and capabilities as JSON.
```



## bangs record start



```text
Usage: bangs record start [--media-type TYPE] [--source SOURCE_ID] [--region X,Y,WIDTH,HEIGHT] [--savepath PATH] [--fps FPS] [--resolution MODE] [--audio MODE] [--microphone-device ID] [--cursor MODE] [--duration SECONDS] [--request-id ID] [--json]
Start video with --source/--region, or use --media-type audio without a screen. Returns a recording ID; use status to confirm progress.
Options:
  --media-type TYPE  video|audio  Recording type; default video. audio writes M4A (AAC) without a screen; omit --source, --region, --fps, --resolution and --cursor.
  --source SOURCE_ID  Video only. Exact monitor ID from record sources. Required unless --region is supplied.
  --region X,Y,WIDTH,HEIGHT  Video only. Physical pixels: with --source, X/Y are monitor-local; otherwise absolute virtual-desktop coordinates (may be negative). The rectangle must fit within one monitor.
  --savepath PATH  MP4 (video) or M4A/AAC (audio) filename or folder under /Users; default /Users/Desktop/Captures/. Existing files are never overwritten.
  --fps FPS  30|60  Video only. Frames per second; default 30.
  --resolution MODE  source|1080p|1440p|4k|8k  Video only. Output size limit; default source. Preserves aspect ratio without upscaling. Actual high-resolution support depends on the encoder.
  --audio MODE  none|system|microphone|both  Audio input; video default none, audio-only default microphone. Audio-only rejects none. system and both include playback from the entire PC.
  --microphone-device ID  Exact audio_inputs ID from record sources; only with microphone or both. Omitted uses the Windows default microphone. Unknown IDs fail without fallback.
  --cursor MODE  include|exclude  Video only. Include or exclude the pointer; default include.
  --duration SECONDS  0..86400  Automatic stop after 1..86400 seconds. Omitted or 0: stop manually with record stop or the recorder UI.
  --request-id ID  Reuse only for an identical start retry. After an uncertain response, read status before retrying.
  --json  Return structured recording metadata.
```



## bangs record status



```text
Usage: bangs record status [RECORDING_ID] [--json]
Read session state without starting or stopping it. Only completed means the MP4 or M4A file is finalized.
Arguments:
  RECORDING_ID  ID returned by start; omit for the active or most recent session.
Options:
  --json  Return structured session state.
```



## bangs record stop



```text
Usage: bangs record stop RECORDING_ID [--json]
Stop this session and finalize its MP4 or M4A. Safe to repeat; if finalization fails, keep the returned recovery file.
Arguments:
  RECORDING_ID  Exact recording ID returned by start or status; not a source ID or application target.
Options:
  --json  Return the finalization result and saved-file metadata.
```
