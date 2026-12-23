# studio-media · Bangstick CLI

[All commands](../docs/en/commands.md) · [한국어](../docs/ko/commands.md)

The blocks below describe syntax. Replace placeholders and check the installed help before running a command.


## bangs studio media atlas cancel



```text
Usage: bangs studio media atlas cancel [--target TARGET] --job-id <value>
Access: [write]
Request atlas cancellation before file commit; keep project and source media unchanged.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --job-id  string; required — Atlas job ID returned by atlas create, in the SAME Studio window/session.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio media atlas cancel 'JOB_ID'
```



## bangs studio media atlas create



```text
Usage: bangs studio media atlas create [--target TARGET] --output <value> [--source <value>] [--count <number>] [--interval <number>] [--start <number>] [--end <number>] [--columns <number>] [--max-frames <number>] [--tile-width <number>] [--tile-height <number>] [--labels] [--overwrite]
Access: [write]
Queue source/timeline thumbnails + JSON (64 MiB staged output max); return jobId. Playback stays unchanged.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --output  string; required — Managed .png/.jpg/.jpeg output plus .json manifest; numbered -001/-002 pages when needed.
  --source  string — 128 MiB per input asset. Managed video path or timeline (default); no project import.
  --count  number — Uniform sample count 1..512, default 16; exclusive with interval. Duplicate frame times collapse.
  --interval  number — Seconds >=0.01; exclusive with count. More than 512 samples fails; increase interval or shorten range.
  --start  number — Inclusive seconds in the selected source/timeline; default 0.
  --end  number — Exclusive seconds in the selected source/timeline; default its duration.
  --columns  number — Grid columns 1..8; default 4.
  --max-frames  number — Max tiles PER IMAGE 1..64, default 16; not total samples. More samples create numbered pages.
  --tile-width  number — Thumbnail width 80..960 pixels; default 320.
  --tile-height  number — Thumbnail height 40..960 pixels; default aspect-derived, capped at 720. Letterbox, no cropping.
  --labels  boolean  (--no-labels sets false) — Frame numbers/timestamps; default true. Use --labels=true or --labels=false.
  --overwrite  boolean  (--no-overwrite sets false) — Default false. --overwrite=true replaces outputs only; cannot overwrite source media or project.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio media atlas create 'OUTPUT'
```



## bangs studio media atlas status



```text
Usage: bangs studio media atlas status [--target TARGET] --job-id <value>
Access: [read]
Read one atlas job's progress, saved image pages, manifest path or error.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --job-id  string; required — Atlas job ID returned by atlas create, in the SAME Studio window/session.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio media atlas status 'JOB_ID'
```



## bangs studio media audio add



```text
Usage: bangs studio media audio add [--target TARGET] --path <value> [--start <number>] [--track <value>] [--mode <value>]
Access: [write]
Add audio on a separate lane from linked original sound; an explicit track overrides automatic placement.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --path  string; required — Managed audio source path; may be a video container with a decodable audio stream.
  --start  number — Timeline start seconds >=0; default playhead. Auto lanes keep this time; explicit tracks may shift for overlap.
  --track  string — Audio track ID. Omit to exclude linked source lanes in both modes. Explicit source lane may shift linked video.
  --mode  string — move: place on a free separate lane. insert: split/shift the chosen audio lane; linked source lanes excluded.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio media audio add 'PATH'
```



## bangs studio media audio analyze



```text
Usage: bangs studio media audio analyze [--target TARGET] --id <value>
Access: [read]
Measure the full source referenced by an audio clip, not only its trimmed timeline range.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --id  string; required — Audio clip ID from clip list/info, with type=audio.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio media audio analyze 'ID'
```



## bangs studio media audio automation apply



```text
Usage: bangs studio media audio automation apply [--target TARGET] --id <value> --points <json> [--path <value>] [--normalize]
Access: [write]
Bake a source-time volume curve into a WAV revision; use set to keep the curve editable.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --id  string; required — Audio clip ID from clip list/info, with type=audio.
  --points  array; required — 1..512 {time,value} points: SOURCE seconds and gain 0..2; sorted, last equal-time point wins.
  --path  string — Managed .wav output; omitted creates an automated revision beside the current source.
  --normalize  boolean  (--no-normalize sets false) — Normalize the baked result; default false. Use --normalize=true or --normalize=false.
  JSON field 'target' (via --json)  number — JSON-only normalization peak 0.01..1, default 0.95; NOT the window-selecting --target flag.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio media audio automation clear



```text
Usage: bangs studio media audio automation clear [--target TARGET] --id <value>
Access: [write]
Remove a stored volume curve and restore its recorded original source binding.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --id  string; required — Audio clip ID from clip list/info, with type=audio.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio media audio automation clear 'ID'
```



## bangs studio media audio automation info



```text
Usage: bangs studio media audio automation info [--target TARGET] --id <value>
Access: [read]
Read an audio clip's editable volume curve, original source and generated preview path.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --id  string; required — Audio clip ID from clip list/info, with type=audio.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio media audio automation info 'ID'
```



## bangs studio media audio automation set



```text
Usage: bangs studio media audio automation set [--target TARGET] --id <value> --points <json> [--path <value>] [--normalize]
Access: [write]
Store an editable source-time volume curve and regenerate that clip's preview WAV.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --id  string; required — Audio clip ID from clip list/info, with type=audio.
  --points  array; required — 1..512 {time,value} points: SOURCE seconds and gain 0..2; sorted, last equal-time point wins.
  --path  string — Managed preview .wav path; omitted generates a source-based revision. Inspect returned previewPath.
  --normalize  boolean  (--no-normalize sets false) — Omitted keeps previous setting, initially false. Use --normalize=true or --normalize=false.
  JSON field 'target' (via --json)  number — JSON-only peak 0.01..1; omitted keeps previous value or 0.95 initially. Not the --target window flag.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio media audio crossfade



```text
Usage: bangs studio media audio crossfade [--target TARGET] --left-id <value> --right-id <value> --duration <number>
Access: [write]
Overlap two audio clips with fade-out/fade-in; move the incoming clip to another track if needed.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --left-id  string; required — Outgoing audio clip ID; must differ from rightId.
  --right-id  string; required — Incoming audio clip ID; its position and possibly its track will change.
  --duration  number; required — Overlap seconds; at least one frame and strictly shorter than both clips after frame rounding.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio media audio export



```text
Usage: bangs studio media audio export [--target TARGET] [--path <value>] [--sample-rate <number>] [--normalize]
Access: [write]
Mix active timeline audio into a 16-bit PCM WAV; no video is written.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --path  string — Managed .wav output, replaces existing output; default Desktop/<project-name>-audio.wav.
  --sample-rate  number — Output samples/second 8000..96000; rounded to an integer. Default 48000.
  --normalize  boolean  (--no-normalize sets false) — Normalize the mix; default false. Use --normalize=true or --normalize=false.
  JSON field 'target' (via --json)  number — JSON-only normalization peak 0.01..1, default 0.95; NOT the window-selecting --target flag.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio media audio process



```text
Usage: bangs studio media audio process [--target TARGET] --id <value> [--path <value>] [--normalize] [--pan <number>] [--low <number>] [--mid <number>] [--high <number>] [--compressor] [--threshold <number>] [--knee <number>] [--ratio <number>] [--attack <number>] [--release <number>]
Access: [write]
Write a processed WAV revision and replace only the selected audio clip's source binding.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --id  string; required — Audio clip ID from clip list/info, with type=audio.
  --path  string — Managed .wav output; omitted creates a revision beside the source. Inspect the returned path.
  --normalize  boolean  (--no-normalize sets false) — Peak normalization; default false. Use --normalize=true or --normalize=false.
  JSON field 'target' (via --json)  number — JSON-only normalization peak 0.01..1, default 0.95; NOT the window-selecting --target flag.
  --pan  number — Stereo pan -1..1; -1=left, 0=center, 1=right.
  --low  number — Low-band EQ gain -24..24 dB; 0=unchanged.
  --mid  number — Mid-band EQ gain -24..24 dB; 0=unchanged.
  --high  number — High-band EQ gain -24..24 dB; 0=unchanged.
  --compressor  boolean  (--no-compressor sets false) — Enable dynamics compression; default false. Use --compressor=true or --compressor=false.
  --threshold  number — Compressor threshold -100..0 dB; used only when compressor=true.
  --knee  number — Compressor knee 0..40 dB; used only when compressor=true.
  --ratio  number — Compressor ratio 1..20; used only when compressor=true.
  --attack  number — Compressor attack 0..1 seconds; used only when compressor=true.
  --release  number — Compressor release 0..1 seconds; used only when compressor=true.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio media audio process 'ID'
```



## bangs studio media clip add



```text
Usage: bangs studio media clip add [--target TARGET] --path <value> [--start <number>] [--track <value>] [--mode <value>]
Access: [write]
Import a video plus its decodable original audio as linked timeline clips.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --path  string; required — Managed video file path, e.g. Desktop/video.mp4; not a .bmedia project.
  --start  number — Preferred timeline start seconds >=0; default current playhead. Placement may shift to avoid overlap.
  --track  string — Unlocked video track ID; omitted auto-selects a video track.
  --mode  string — move (default) uses normal import placement; insert opens space at start and preserves linked source audio.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio media clip add 'PATH'
```



## bangs studio media clip crop



```text
Usage: bangs studio media clip crop [--target TARGET] --id <value> [--x <number>] [--y <number>] [--width <number>] [--height <number>] [--reset]
Access: [write]
Crop a video/image source in percent; provide width and height or reset=true.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --id  string; required — Clip ID from clip list/info; not an asset or track ID.
  --x  number — Left edge in original-source percent 0..100; default 0. x+width must be <=100.
  --y  number — Top edge in original-source percent 0..100; default 0. y+height must be <=100.
  --width  number — Source width percent 0.001..100; REQUIRED unless reset=true.
  --height  number — Source height percent 0.001..100; REQUIRED unless reset=true.
  --reset  boolean  (--no-reset sets false) — --reset=true restores full source and ignores coordinates; otherwise width and height are required.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio media clip crop 'ID'
```



## bangs studio media clip duplicate



```text
Usage: bangs studio media clip duplicate [--target TARGET] [--id <value>] [--start <number>] [--track <value>] [--ids <json>] [--offset <number>] [--mode <value>] [--anchor-id <value>] [--dry-run]
Access: [write]
Copy selected clips at the playhead, keeping their relative timing and linked audio.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --id  string — One clip ID; exclusive with ids. Exactly one of id or ids is required.
  --start  number — Absolute start in seconds. Omit both start and offset to copy at the current playhead.
  --track  string — Destination for anchorId (default first selected ID); relative same-kind track offsets remain. Omit to keep tracks.
  --ids  array — 1..512 clip IDs as a JSON array; exclusive with id. Duplicates are processed once.
  --offset  number — Signed timeline seconds added to every selected clip; exclusive with start. Relative gaps are preserved.
  --mode  string — auto makes space on overlap. move requires space. insert shifts later clips. Defaults to auto at the playhead.
  --anchor-id  string — Selected clip whose track maps to track; default first selected ID. Other same-kind track offsets are kept.
  --dry-run  boolean  (--no-dry-run sets false) — --dry-run=true previews changes without editing. Planned new IDs do not yet refer to saved clips.
  --json <object>  Use one JSON object instead of individual function arguments.
Example: bangs studio media clip duplicate --json '{"id":"CLIP_ID","start":10}'
```



## bangs studio media clip fit



```text
Usage: bangs studio media clip fit [--target TARGET] --id <value> [--mode <value>]
Access: [write]
Center and size a video/image with contain, cover or native mode; reset rotation to zero.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --id  string; required — Clip ID from clip list/info; not an asset or track ID.
  --mode  string — contain (default), cover or native; centers position/anchor and resets rotation to 0.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio media clip fit 'ID'
```



## bangs studio media clip flip



```text
Usage: bangs studio media clip flip [--target TARGET] --id <value> [--horizontal] [--vertical]
Access: [write]
Set horizontal/vertical mirroring on a video/image; provide at least one direction.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --id  string; required — Clip ID from clip list/info; not an asset or track ID.
  --horizontal  boolean  (--no-horizontal sets false) — Set left-right mirror: --horizontal=true/false. Supply this or vertical; false removes mirroring.
  --vertical  boolean  (--no-vertical sets false) — Set top-bottom mirror: --vertical=true/false. Supply this or horizontal; false removes mirroring.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio media clip flip 'ID'
```



## bangs studio media clip info



```text
Usage: bangs studio media clip info [--target TARGET] --id <value>
Access: [read]
Read one clip's source bounds, timing, style, locks, links and playback direction.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --id  string; required — Clip ID from clip list/info; not an asset or track ID.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio media clip info 'ID'
```



## bangs studio media clip link



```text
Usage: bangs studio media clip link [--target TARGET] --video-id <value> --audio-id <value>
Access: [write]
Link an already aligned video/audio pair for synchronized timing edits; no automatic alignment.

Subcommands:
  info  [read]  Read a clip's partner ID, link group and enabled state; not timing measurements.; bangs studio media clip link info --help
Run `bangs studio media clip link <command> --help` for subcommand options.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --video-id  string; required — Video clip ID; align start, duration, source start and speed magnitude with audioId first.
  --audio-id  string; required — Audio clip ID; must already align with videoId, and neither clip/track may be locked.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio media clip link info



```text
Usage: bangs studio media clip link info [--target TARGET] --id <value>
Access: [read]
Read a clip's partner ID, link group and enabled state; not timing measurements.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --id  string; required — Clip ID from clip list/info; not an asset or track ID.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio media clip link info 'ID'
```



## bangs studio media clip list



```text
Usage: bangs studio media clip list [--target TARGET] [--offset <number>] [--limit <number>] [--type <value>] [--track-id <value>]
Access: [read]
List filtered, paginated timeline clips with IDs, times and source paths.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --offset  number — Zero-based result offset; default 0.
  --limit  number — Result count 1..500; default 100. Continue with nextOffset when not null.
  --type  string — Filter by video, audio, image, text, shape or freehand; omitted includes every type.
  --track-id  string — Track ID filter from track list; omitted includes every track.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio media clip move



```text
Usage: bangs studio media clip move [--target TARGET] [--id <value>] [--start <number>] [--track <value>] [--ids <json>] [--offset <number>] [--mode <value>] [--anchor-id <value>] [--dry-run]
Access: [write]
Move selected clips together, or insert them and shift destination clips; linked audio follows once.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --id  string — One clip ID; exclusive with ids. Exactly one of id or ids is required.
  --start  number — Absolute timeline seconds for the selection start; exclusive with offset. Linked timing and internal gaps stay.
  --track  string — Destination for anchorId (default first selected ID); relative same-kind track offsets remain. Omit to keep tracks.
  --ids  array — 1..512 clip IDs as a JSON array; exclusive with id. Duplicates are processed once.
  --offset  number — Signed timeline seconds added to every selected clip; exclusive with start. Relative gaps are preserved.
  --mode  string — move (default) requires space; insert splits and shifts destination tracks plus linked original audio.
  --anchor-id  string — Selected clip whose track maps to track; default first selected ID. Other same-kind track offsets are kept.
  --dry-run  boolean  (--no-dry-run sets false) — --dry-run=true previews changes without editing. Planned new IDs do not yet refer to saved clips.
  --json <object>  Use one JSON object instead of individual function arguments.
Example: bangs studio media clip move --json '{"ids":["CLIP_A","CLIP_B"],"offset":1}'
```



## bangs studio media clip remove



```text
Usage: bangs studio media clip remove [--target TARGET] [--id <value>] [--ids <json>] [--dry-run]
Access: [write]
Delete selected clips and linked partners once in one Undo step; keep all source media files.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --id  string — One clip ID; exclusive with ids. Exactly one of id or ids is required.
  --ids  array — 1..512 clip IDs as a JSON array; exclusive with id. Duplicates are processed once.
  --dry-run  boolean  (--no-dry-run sets false) — --dry-run=true previews changes without editing. Planned new IDs do not yet refer to saved clips.
  --json <object>  Use one JSON object instead of individual function arguments.
Example: bangs studio media clip remove --json '{"id":"CLIP_ID"}'
```



## bangs studio media clip split



```text
Usage: bangs studio media clip split [--target TARGET] --id <value> --time <number>
Access: [write]
Split a clip and its linked partner at an absolute timeline time inside the clip.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --id  string; required — Clip ID from clip list/info; not an asset or track ID.
  --time  number; required — Absolute timeline seconds strictly inside the clip, not seconds relative to its start.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio media clip trim



```text
Usage: bangs studio media clip trim [--target TARGET] --id <value> [--source-in <number>] [--source-out <number>] [--duration <number>]
Access: [write]
Change source bounds or timeline duration, retaining the clip and its audio/video link.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --id  string; required — Clip ID from clip list/info; not an asset or track ID.
  --source-in  number — Original-source seconds >=0; the lower source bound, including reverse video.
  --source-out  number — Exclusive original-source end seconds, after sourceIn; cannot be combined with duration.
  --duration  number — Timeline duration seconds, at least one frame; cannot be combined with sourceOut.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio media clip trim 'ID'
```



## bangs studio media clip unlink



```text
Usage: bangs studio media clip unlink [--target TARGET] --id <value>
Access: [write]
Detach a video/audio pair without deleting clips; restore audio temporarily muted by reverse playback.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --id  string; required — Either linked video or audio clip ID; both clips remain on the timeline.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio media clip unlink 'ID'
```



## bangs studio media clip update



```text
Usage: bangs studio media clip update [--target TARGET] [--id <value>] [--name <value>] [--start <number>] [--duration <number>] [--source-in <number>] [--volume <number>] [--speed <number>] [--text <value>] [--x <number>] [--y <number>] [--font-size <number>] [--opacity <number>] [--fade-in <number>] [--fade-out <number>] [--track <value>] [--scale <number>] [--rotation <number>] [--font-family <value>] [--color <value>] [--font-weight <value>] [--text-align <value>] [--ripple] [--fill <value>] [--stroke <value>] [--stroke-width <number>] [--reverse] [--outline] [--outline-color <value>] [--outline-width <number>] [--ids <json>] [--dry-run] [--offset-x <number>] [--offset-y <number>] [--scale-factor <number>] [--rotation-delta <number>]
Access: [write]
Edit one clip, or apply common properties to selected clips atomically; use clip move for bulk timing.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --id  string — One clip ID; exclusive with ids. Exactly one of id or ids is required.
  --name  string — Nonempty clip display name; omitted keeps the current name.
  --start  number — Absolute timeline seconds >=0; rounded to project frames.
  --duration  number — Timeline duration in seconds; at least one project frame after rounding.
  --source-in  number — Original-source seconds >=0; the lower source bound, including reverse video.
  --volume  number — Selected-clip gain 0..2; 1=original. Does NOT change the linked partner; edit its audio ID separately.
  --speed  number — Video: -8..-0.05 or 0.05..8 (negative=reverse). Audio: 0.05..8. Zero is invalid.
  --text  string — Text-clip content; empty string is allowed for an existing text clip.
  --x  number — Horizontal canvas position 0..100 percent; 50=center. Omit to keep the current position.
  --y  number — Vertical canvas position 0..100 percent; 50=center. Omit to keep the current position.
  --font-size  number — Text-clip font size in project pixels, >=1; omitted keeps the current size.
  --opacity  number — Opacity 0..1, where 0 is transparent; omitted keeps the current value.
  --fade-in  number — Fade-in seconds >=0, rounded to project frames; omitted keeps the current fade.
  --fade-out  number — Fade-out seconds >=0, rounded to project frames; omitted keeps the current fade.
  --track  string — Compatible unlocked track ID from track list; omitted keeps the current track.
  --scale  number — Scale multiplier 0.01..100; omitted keeps the current value.
  --rotation  number — Rotation in degrees, -36000..36000; omitted keeps the current value.
  --font-family  string — Text-clip font family; omitted keeps the current family.
  --color  string — Text CSS color, e.g. #ffee00; omitted keeps the current value.
  --font-weight  string — Text weight: normal or bold; omitted keeps the current value.
  --text-align  string — Text alignment: left, center or right; omitted keeps the current value.
  --ripple  boolean  (--no-ripple sets false) — true inserts at start with optional track only. No speed/duration/style changes; prefer clip move --mode insert.
  --fill  string — Shape-clip fill CSS color; omitted keeps the current fill.
  --stroke  string — Shape-clip stroke CSS color; omitted keeps the current stroke.
  --stroke-width  number — Shape-clip stroke width in project pixels, 0..2048; 0=no stroke.
  --reverse  boolean  (--no-reverse sets false) — --reverse=true/false keeps speed magnitude; overrides speed sign. Original audio is muted only in reverse.
  --outline  boolean  (--no-outline sets false) — --outline=true/false enables text outline; omitted keeps current state.
  --outline-color  string — Outline hex color #RGB or #RRGGBB; omitted keeps current color.
  --outline-width  number — Outline width 0..64 project pixels; 0 hides stroke. Omitted keeps current width.
  --ids  array — 1..512 clip IDs as a JSON array; exclusive with id. Duplicates are processed once.
  --dry-run  boolean  (--no-dry-run sets false) — --dry-run=true validates a detached edit without changing project/history; single id supports all its edits.
  --offset-x  number — Relative horizontal movement in percent of project width; moves the entire visual selection by one delta.
  --offset-y  number — Relative vertical movement in percent of project height; preserves separation between selected objects.
  --scale-factor  number — Multiply selected visual scales and center distances by 0.01..100; not combined with absolute transforms.
  --rotation-delta  number — Rotate visual selection about its shared center by degrees; preserves relative positions and timing.
  --json <object>  Use one JSON object instead of individual function arguments.
Example: bangs studio media clip update --json '{"id":"TEXT_CLIP_ID","text":"Updated caption","dryRun":true}'
```



## bangs studio media export



```text
Usage: bangs studio media export [--target TARGET] [--path <value>] [--output-width <number>] [--output-height <number>] [--output-fit <value>] [--video-bitrate <number>] [--audio-bitrate <number>] [--video-codec <value>] [--audio-codec <value>] [--range-start <number>] [--range-end <number>]
Access: [write]
Render MP4/WebM: PCM <=256 MiB, estimated output <=1 GiB. Use export start for a managed job.

Subcommands:
  cancel  [write]  Request render cancellation before commit; use export status to confirm the final state.; bangs studio media export cancel --help
  start  [write]  Queue MP4/WebM (PCM <=256 MiB, estimated output <=1 GiB); return jobId, not a finished file.; bangs studio media export start --help
  status  [read]  Read an export job's state, progress, actual output or error without starting another render.; bangs studio media export status --help
Run `bangs studio media export <command> --help` for subcommand options.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --path  string — Managed .mp4/.webm output; existing file is replaced. Omit for the project-based default.
  --output-width  number — Even pixels 16..8192; max 35,389,440 total pixels. Omit height to preserve aspect ratio.
  --output-height  number — Even pixels 16..8192; max 35,389,440 total pixels. Omit width to preserve aspect ratio.
  --output-fit  string — contain (default), cover or stretch; export-only framing, no editable-project changes.
  --video-bitrate  number — Integer bits/s 1..200000000; default scales with resolution/FPS, up to 160000000.
  --audio-bitrate  number — Integer audio bits/s 1..1536000; default 128000.
  --video-codec  string — avc (MP4 default), vp9 (WebM default), or vp8; support depends on the encoder.
  --audio-codec  string — aac (MP4 default) or opus (WebM default); support depends on the encoder.
  --range-start  number — Inclusive timeline seconds, default 0; rounded to project frames.
  --range-end  number — Exclusive timeline seconds, default timeline end; must follow rangeStart within the project.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio media export cancel



```text
Usage: bangs studio media export cancel [--target TARGET] --job-id <value>
Access: [write]
Request render cancellation before commit; use export status to confirm the final state.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --job-id  string; required — Export job ID returned by export start, in the SAME Studio window/session.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio media export cancel 'JOB_ID'
```



## bangs studio media export start



```text
Usage: bangs studio media export start [--target TARGET] [--path <value>] [--output-width <number>] [--output-height <number>] [--output-fit <value>] [--video-bitrate <number>] [--audio-bitrate <number>] [--video-codec <value>] [--audio-codec <value>] [--range-start <number>] [--range-end <number>]
Access: [write]
Queue MP4/WebM (PCM <=256 MiB, estimated output <=1 GiB); return jobId, not a finished file.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --path  string — Managed .mp4/.webm output; existing file is replaced. Omit for the project-based default.
  --output-width  number — Even pixels 16..8192; max 35,389,440 total pixels. Omit height to preserve aspect ratio.
  --output-height  number — Even pixels 16..8192; max 35,389,440 total pixels. Omit width to preserve aspect ratio.
  --output-fit  string — contain (default), cover or stretch; export-only framing, no editable-project changes.
  --video-bitrate  number — Integer bits/s 1..200000000; default scales with resolution/FPS, up to 160000000.
  --audio-bitrate  number — Integer audio bits/s 1..1536000; default 128000.
  --video-codec  string — avc (MP4 default), vp9 (WebM default), or vp8; support depends on the encoder.
  --audio-codec  string — aac (MP4 default) or opus (WebM default); support depends on the encoder.
  --range-start  number — Inclusive timeline seconds, default 0; rounded to project frames.
  --range-end  number — Exclusive timeline seconds, default timeline end; must follow rangeStart within the project.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio media export status



```text
Usage: bangs studio media export status [--target TARGET] --job-id <value>
Access: [read]
Read an export job's state, progress, actual output or error without starting another render.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --job-id  string; required — Export job ID returned by export start, in the SAME Studio window/session.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio media export status 'JOB_ID'
```



## bangs studio media frame capture



```text
Usage: bangs studio media frame capture [--target TARGET] --path <value> [--time <number>] [--frame <number>]
Access: [write]
Pause, optionally seek, then save one rendered timeline frame as PNG; existing output is replaced.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --path  string; required — Managed .png output; replaces existing file. Captures the rendered timeline, not a raw source.
  --time  number — Timeline seconds to seek before capture; omitted keeps current position. Exclusive with frame.
  --frame  number — Zero-based timeline frame to seek before capture; exclusive with time.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio media frame capture 'PATH'
```



## bangs studio media history redo



```text
Usage: bangs studio media history redo [--target TARGET]
Access: [write]
Reapply one undone project edit; return whether a history step was applied.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio media history undo



```text
Usage: bangs studio media history undo [--target TARGET]
Access: [write]
Undo one available project edit; return whether a history step was applied.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio media image add



```text
Usage: bangs studio media image add [--target TARGET] --path <value> [--start <number>] [--duration <number>] [--track <value>] [--mode <value>]
Access: [write]
Import an image as a timed clip on a video or elements track.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --path  string; required — Managed still-image path; the image becomes a timeline clip, not a new project.
  --start  number — Preferred timeline start seconds >=0; default current playhead. Placement may shift to avoid overlap.
  --duration  number — Timeline seconds, at least one frame; default 5 seconds before placement constraints.
  --track  string — Unlocked video/elements track ID; omitted auto-selects a compatible track.
  --mode  string — move (default) uses normal import placement; insert opens space at start and preserves linked source audio.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio media image add 'PATH'
```



## bangs studio media media list



```text
Usage: bangs studio media media list [--target TARGET]
Access: [read]
List referenced source asset IDs and paths, not timeline clip instances.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio media media relink



```text
Usage: bangs studio media media relink [--target TARGET] --id <value> --path <value>
Access: [write]
Replace one source asset's path and update all clips that reference that asset.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --id  string; required — Source asset ID from media list; not a timeline clip ID.
  --path  string; required — Managed replacement source path of the expected media kind; changes every referring clip.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio media media validate



```text
Usage: bangs studio media media validate [--target TARGET]
Access: [read]
Check source bindings and file availability; read result.ok and result.missing.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio media project info



```text
Usage: bangs studio media project info [--target TARGET]
Access: [read]
Read project identity, unsaved state, dimensions, duration and media counts.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio media project new



```text
Usage: bangs studio media project new [--target TARGET] [--discard]
Access: [write]
Create an empty project; unsaved work is protected unless discard=true.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --discard  boolean  (--no-discard sets false) — Allow unsaved replacement; default false. Use --discard=true or --discard=false (no space).
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio media project open



```text
Usage: bangs studio media project open [--target TARGET] --path <value> [--discard]
Access: [write]
Open a .bmedia project and its source references; save or explicitly discard unsaved work first.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --path  string; required — Managed .bmedia project path; use clip add for an ordinary video file.
  --discard  boolean  (--no-discard sets false) — Allow unsaved replacement; default false. Use --discard=true or --discard=false (no space).
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio media project open 'PATH'
```



## bangs studio media project save



```text
Usage: bangs studio media project save [--target TARGET] [--path <value>]
Access: [write]
Save an editable .bmedia file with source paths, not embedded media or a rendered video.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --path  string — Managed .bmedia output; replaces named output. Omit to reuse saved path or create a unique Desktop file.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio media project update



```text
Usage: bangs studio media project update [--target TARGET] [--width <number>] [--height <number>] [--fps <number>] [--master-volume <number>]
Access: [write]
Change canvas, FPS or master gain and pause playback; FPS edits preserve timing in seconds.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --width  number — Even project pixels 16..8192; width*height <=33,177,600. Omitted keeps current width.
  --height  number — Even project pixels 16..8192; width*height <=33,177,600. Omitted keeps current height.
  --fps  number — Frames/second 1..120, e.g. 29.97; omitted keeps current FPS. Unlock all clips/tracks before changing.
  --master-volume  number — Project master gain 0..2; 1=original. Omitted keeps current gain (initially 1).
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio media project validate



```text
Usage: bangs studio media project validate [--target TARGET]
Access: [read]
Check timeline ranges, overlaps, links and source availability; read result.valid and errors.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio media shape add



```text
Usage: bangs studio media shape add [--target TARGET] --kind <value> [--start <number>] [--duration <number>] [--track <value>] [--x <number>] [--y <number>] [--scale <number>] [--rotation <number>] [--fill <value>] [--stroke <value>] [--stroke-width <number>] [--opacity <number>]
Access: [write]
Create a timed rectangle, circle or triangle on an elements track.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --kind  string; required — rect, circle or triangle.
  --start  number — Absolute timeline seconds >=0; default 0.
  --duration  number — Timeline seconds, at least one frame; default 3.
  --track  string — Unlocked elements track ID from track list; must have space for the clip.
  --x  number — Horizontal canvas percent 0..100; default 50 (center).
  --y  number — Vertical canvas percent 0..100; default 50 (center).
  --scale  number — Scale multiplier 0.01..100; default 1.
  --rotation  number — Rotation in degrees -36000..36000; default 0.
  --fill  string — Shape fill CSS color; default #ffffff.
  --stroke  string — Shape stroke CSS color; default #000000.
  --stroke-width  number — Stroke width in project pixels 0..2048; default 0 (no stroke).
  --opacity  number — Opacity 0..1; default 1.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio media shape add 'KIND'
```



## bangs studio media subtitle export



```text
Usage: bangs studio media subtitle export [--target TARGET] --path <value> [--format <value>] [--track <value>]
Access: [write]
Write marked subtitle cues to an SRT/VTT text file; this does not render or burn in subtitles.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --path  string; required — Managed .srt/.vtt output matching format; replaces existing file.
  --format  string — srt or vtt; default inferred from matching output extension.
  --track  string — Track ID filter from track list; omitted exports all marked subtitle cues.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio media subtitle export 'PATH'
```



## bangs studio media subtitle import



```text
Usage: bangs studio media subtitle import [--target TARGET] [--path <value>] [--text <value>] [--format <value>] [--offset <number>] [--track <value>] [--name <value>] [--x <number>] [--y <number>] [--font-size <number>] [--font-family <value>] [--color <value>] [--font-weight <value>] [--text-align <value>] [--outline] [--outline-color <value>] [--outline-width <number>]
Access: [write]
Import one SRT/VTT path or text body as marked subtitle clips; overlapping cues use separate tracks.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --path  string — Managed .srt/.vtt file; provide exactly one of path and text.
  --text  string — Complete SRT/VTT document text; provide exactly one of text and path.
  --format  string — auto (default), srt or vtt; parses the supplied document.
  --offset  number — Signed seconds added to every imported cue; default 0. Resulting starts cannot be negative.
  --track  string — Initial unlocked elements track ID; overlaps allocate additional tracks.
  --name  string — Name for newly created subtitle tracks; not a clip name.
  --x  number — Horizontal canvas percent 0..100; default 50.
  --y  number — Vertical canvas percent 0..100; default 88.
  --font-size  number — Project pixels 1..2048; default max(24, round(projectHeight*0.045)).
  --font-family  string — Font family; default sans-serif.
  --color  string — Text CSS color; default #ffffff.
  --font-weight  string — normal (default) or bold.
  --text-align  string — left, center (default) or right.
  --outline  boolean  (--no-outline sets false) — --outline=true/false enables text outline; default false.
  --outline-color  string — Outline hex color #RGB or #RRGGBB; default #000000. Requires outline=true to display.
  --outline-width  number — Outline width 0..64 project pixels; default 2. Scales with text and output; 0 hides stroke.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio media subtitle list



```text
Usage: bangs studio media subtitle list [--target TARGET] [--track <value>] [--offset <number>] [--limit <number>]
Access: [read]
List marked subtitle cues with IDs and times; exclude ordinary text overlays.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --track  string — Track ID filter from track list; omitted includes all marked subtitle cues.
  --offset  number — Zero-based result offset; default 0.
  --limit  number — Result count 1..500; default 100. Continue with nextOffset when not null.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio media subtitle shift



```text
Usage: bangs studio media subtitle shift [--target TARGET] --seconds <number> [--track <value>]
Access: [write]
Move marked subtitle cues on all or one track by a signed time offset.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --seconds  number; required — Signed timeline seconds added to selected cues; rounded to frames. Negative resulting times fail.
  --track  string — Track ID from track list; omitted shifts all marked subtitle cues.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio media subtitle shift SECONDS
```



## bangs studio media text add



```text
Usage: bangs studio media text add [--target TARGET] --text <value> [--name <value>] [--start <number>] [--duration <number>] [--x <number>] [--y <number>] [--font-size <number>] [--opacity <number>] [--fade-in <number>] [--fade-out <number>] [--track <value>] [--font-family <value>] [--color <value>] [--font-weight <value>] [--text-align <value>] [--scale <number>] [--rotation <number>] [--outline] [--outline-color <value>] [--outline-width <number>]
Access: [write]
Create a styled text overlay with its own timeline interval; use subtitle import for SRT/VTT cues.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --text  string; required — Nonempty overlay text; SRT/VTT parsing belongs to subtitle import.
  --name  string — Nonempty clip display name; default Text.
  --start  number — Absolute timeline seconds >=0; default 0.
  --duration  number — Timeline seconds, at least one frame; default 3.
  --x  number — Horizontal canvas percent; 50=center and default. Values outside the canvas are allowed.
  --y  number — Vertical canvas percent; 50=center and default. Values outside the canvas are allowed.
  --font-size  number — Font size in project pixels, >=1; default 48.
  --opacity  number — Opacity 0..1; default 1.
  --fade-in  number — Fade-in seconds >=0; default 0.
  --fade-out  number — Fade-out seconds >=0; default 0.
  --track  string — Unlocked elements track ID from track list; must have space for the clip.
  --font-family  string — Font family; default sans-serif.
  --color  string — Text CSS color; default #ffffff.
  --font-weight  string — normal (default) or bold.
  --text-align  string — left, center (default) or right.
  --scale  number — Scale multiplier 0.01..100; default 1.
  --rotation  number — Rotation in degrees -36000..36000; default 0.
  --outline  boolean  (--no-outline sets false) — --outline=true/false enables text outline; default false.
  --outline-color  string — Outline hex color #RGB or #RRGGBB; default #000000. Requires outline=true to display.
  --outline-width  number — Outline width 0..64 project pixels; default 2. Scales with text and output; 0 hides stroke.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio media text add 'TEXT'
```



## bangs studio media track add



```text
Usage: bangs studio media track add [--target TARGET] --kind <value> [--name <value>]
Access: [write]
Create an empty video, audio or elements track; no media is imported.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --kind  string; required — Track kind: video, audio or elements.
  --name  string — Unique nonempty track name; omitted generates a name from its kind.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio media track add 'KIND'
```



## bangs studio media track list



```text
Usage: bangs studio media track list [--target TARGET]
Access: [read]
List track IDs, order, kinds, lock/playback states and clip counts.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio media track move



```text
Usage: bangs studio media track move [--target TARGET] --id <value> --direction <value>
Access: [write]
Reorder a track within its own kind; clip start times do not move.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --id  string; required — Track ID from track list; not a clip or asset ID.
  --direction  string; required — up or down among tracks of the same kind; a boundary returns moved=false.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio media track remove



```text
Usage: bangs studio media track remove [--target TARGET] --id <value>
Access: [write]
Delete a non-primary track and its clips; unlink surviving partners on other tracks.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --id  string; required — Track ID from track list; not a clip or asset ID.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio media track remove 'ID'
```



## bangs studio media track update



```text
Usage: bangs studio media track update [--target TARGET] --id <value> [--name <value>] [--locked] [--muted] [--disabled] [--volume <number>] [--solo]
Access: [write]
Set track name, edit lock, enabled state, mute, gain or same-kind solo state.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --id  string; required — Track ID from track list; not a clip or asset ID.
  --name  string — Nonempty track display name; omitted keeps the current name.
  --locked  boolean  (--no-locked sets false) — Edit lock: --locked=true/false; omitted keeps its state.
  --muted  boolean  (--no-muted sets false) — Audio mute: --muted=true/false; does not hide visuals. Omitted keeps its state.
  --disabled  boolean  (--no-disabled sets false) — --disabled=true excludes rendering/playback, false enables; NOT UI collapse. Omit to keep state.
  --volume  number — Track gain 0..2; 1=original. Omitted keeps current gain.
  --solo  boolean  (--no-solo sets false) — --solo=true isolates this track within its kind (video/audio/elements); false clears. Omit to keep.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio media track update 'ID'
```



## bangs studio media transition add



```text
Usage: bangs studio media transition add [--target TARGET] --from-id <value> --to-id <value> --kind <value> --duration <number> [--offset <number>] [--easing <value>] [--direction <value>] [--alpha <number>] [--alpha-start <number>] [--alpha-end <number>]
Access: [write]
Add fade, slide, wipe or alpha blend between adjacent video/image clips on the same track.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --from-id  string; required — Outgoing video/image clip ID; must be adjacent to toId on the same unlocked track.
  --to-id  string; required — Incoming video/image clip ID immediately after fromId on the same unlocked track.
  --kind  string; required — fade, slide, wipe or blend. Alpha parameters affect blend only.
  --duration  number; required — Seconds >0; rounded to an even frame count, <= twice the shorter participating clip.
  --offset  number — Signed seconds shifting the transition center from the cut; default 0.
  --easing  string — linear (default), ease-in or ease-out.
  --direction  string — left or right; applies to slide. Omitted slide direction is right.
  --alpha  number — Fixed incoming opacity 0..1; sets both endpoints. Mutually exclusive with alphaStart/alphaEnd.
  --alpha-start  number — Incoming opacity at transition start 0..1; default 0. Do not combine with alpha.
  --alpha-end  number — Incoming opacity at transition end 0..1; default 1. Equal endpoints give a fixed mix; no alpha.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio media transition list



```text
Usage: bangs studio media transition list [--target TARGET] [--track <value>]
Access: [read]
List transition IDs, clip pairs, kinds, timing and stored alpha values.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --track  string — Track ID filter from track list; omitted includes every transition.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio media transition remove



```text
Usage: bangs studio media transition remove [--target TARGET] --id <value>
Access: [write]
Delete a transition while keeping both participating clips.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --id  string; required — Transition ID from transition list; not a clip ID.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio media transition remove 'ID'
```



## bangs studio media transition update



```text
Usage: bangs studio media transition update [--target TARGET] --id <value> [--kind <value>] [--duration <number>] [--offset <number>] [--easing <value>] [--direction <value>] [--alpha <number>] [--alpha-start <number>] [--alpha-end <number>]
Access: [write]
Change supplied transition properties only; omitted properties keep their current values.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --id  string; required — Transition ID from transition list; not a clip ID.
  --kind  string — fade, slide, wipe or blend; omitted keeps the current kind.
  --duration  number — Seconds >0, rounded to an even frame count; omitted keeps current duration.
  --offset  number — Signed seconds shifting center from the cut; omitted preserves current position when timing is unchanged.
  --easing  string — linear, ease-in or ease-out; omitted keeps current easing.
  --direction  string — left or right for slide; omitted keeps current direction.
  --alpha  number — Fixed incoming opacity 0..1; sets both endpoints. Mutually exclusive with alphaStart/alphaEnd.
  --alpha-start  number — Incoming opacity 0..1 at start; omitted KEEPS current value. Do not combine with alpha.
  --alpha-end  number — Incoming opacity 0..1 at end; omitted KEEPS current value. Do not combine with alpha.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio media transition update 'ID'
```



## bangs studio media transport info



```text
Usage: bangs studio media transport info [--target TARGET]
Access: [read]
Read playhead, playing state, duration, FPS and Undo/Redo availability.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio media transport pause



```text
Usage: bangs studio media transport pause [--target TARGET]
Access: [write]
Pause at the current position; use transport play to resume.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio media transport play



```text
Usage: bangs studio media transport play [--target TARGET]
Access: [write]
Start or resume playback; calling again while playing does not pause.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio media transport seek



```text
Usage: bangs studio media transport seek [--target TARGET] [--time <number>] [--frame <number>]
Access: [write]
Pause and move to a timeline time or frame; provide exactly one of time and frame.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --time  number — Absolute timeline seconds >=0, rounded to a frame; exactly one of time/frame.
  --frame  number — Zero-based integer timeline frame within the project; exactly one of frame/time.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio media transport step



```text
Usage: bangs studio media transport step [--target TARGET] [--frames <number>]
Access: [write]
Pause and move by a signed frame count, clamped to the timeline bounds.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --frames  number — Signed integer frame delta -1000000..1000000; default 1. Clamped to timeline bounds.
  --json <object>  Use one JSON object instead of individual function arguments.
```
