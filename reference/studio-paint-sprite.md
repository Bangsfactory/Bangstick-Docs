# studio-paint-sprite · Bangstick CLI

[All commands](../docs/en/commands.md) · [한국어](../docs/ko/commands.md)

The blocks below describe syntax. Replace placeholders and check the installed help before running a command.


## bangs studio paint sprite analyze



```text
Usage: bangs studio paint sprite analyze [--target TARGET] [--path <value>] [--id <number>] [--cell-width <number>] [--cell-height <number>] [--alpha-threshold <number>] [--detail-limit <number>]
Access: [read]
Analyze a raster layer or workspace image for alpha bounds, grid candidates, and explicit grid occupancy.

Subcommands:
  regions  [read]  Detect persistent sprite-grid column regions plus residual occupied components from a workspace…; bangs studio paint sprite analyze regions --help
Run `bangs studio paint sprite analyze <command> --help` for subcommand options.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --path  string — Optional workspace image path; otherwise analyze active raster layer.
  --id  number — Optional active-document raster layer id.
  --cell-width  number — Optional explicit grid cell width.
  --cell-height  number — Optional explicit grid cell height.
  --alpha-threshold  number — Ignore alpha at or below 0..254.
  --detail-limit  number — Maximum nonempty cell details returned, 0..1024.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint sprite analyze regions



```text
Usage: bangs studio paint sprite analyze regions [--target TARGET] [--path <value>] [--id <number>] [--cell-width <number>] [--cell-height <number>] [--alpha-threshold <number>] [--persistent-ratio <number>] [--min-cells <number>]
Access: [read]
Detect persistent sprite-grid column regions plus residual occupied components from a workspace image or active raster layer. Useful for mixed sheets containing character frames and portraits.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --path  string — Optional workspace PNG path; otherwise use active raster layer.
  --id  number — Optional raster layer id.
  --cell-width  number — Optional explicit base cell width.
  --cell-height  number — Optional explicit base cell height.
  --alpha-threshold  number — Ignore alpha at or below 0..254.
  --persistent-ratio  number — Column occupancy ratio 0.5..1 used to detect persistent grid regions.
  --min-cells  number — Minimum residual component cells.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint sprite animation clear



```text
Usage: bangs studio paint sprite animation clear [--target TARGET] [--animation <value>] [--start-index <number>] [--count <number>] [--indices <json>]
Access: [write]
Clear animation grouping metadata from selected frames.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --animation  string — Optional existing animation group to clear.
  --start-index  number — Optional first frame index.
  --count  number — Optional number of frames.
  --indices  object — Optional object with items containing frame indices.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint sprite animation list



```text
Usage: bangs studio paint sprite animation list [--target TARGET]
Access: [read]
List animation groups stored in sprite frame metadata.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint sprite animation tag



```text
Usage: bangs studio paint sprite animation tag [--target TARGET] --name <value> [--start-index <number>] [--count <number>] [--indices <json>] [--loop] [--duration <number>] [--pivot-x <number>] [--pivot-y <number>]
Access: [write]
Assign an animation name, order, loop flag, optional duration, and pivot to selected frames.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --name  string; required — Animation name.
  --start-index  number — Optional first global frame index.
  --count  number — Optional number of frames.
  --indices  object — Optional object with items containing global frame indices.
  --loop  boolean  (--no-loop sets false) — Animation loops; default true.
  --duration  number — Optional duration applied to every selected frame, 16..60000 ms.
  --pivot-x  number — Normalized pivot x, 0..1.
  --pivot-y  number — Normalized pivot y, 0..1.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio paint sprite animation tag 'NAME'
```



## bangs studio paint sprite batch quantize



```text
Usage: bangs studio paint sprite batch quantize [--target TARGET] [--animation <value>] [--start-index <number>] [--count <number>] [--indices <json>] [--colors <number>] [--alpha-threshold <number>] [--grayscale] [--shared-palette]
Access: [write]
Reduce selected raster frames to a shared or per-frame palette in one undoable action.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --animation  string — Optional animation group filter.
  --start-index  number — Optional first frame index.
  --count  number — Optional number of frames.
  --indices  object — Optional object with frame indices.
  --colors  number — Target palette colors, 1..256.
  --alpha-threshold  number — Ignore alpha at or below 0..254.
  --grayscale  boolean  (--no-grayscale sets false) — Quantize through grayscale.
  --shared-palette  boolean  (--no-shared-palette sets false) — Use one palette across all selected frames; default true.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint sprite batch resize



```text
Usage: bangs studio paint sprite batch resize [--target TARGET] --width <number> --height <number> [--animation <value>] [--start-index <number>] [--count <number>] [--indices <json>] [--filter <value>] [--preserve-anchor] [--pivot-x <number>] [--pivot-y <number>] [--update-canvas]
Access: [write]
Resize selected raster sprite frames together using nearest or smooth filtering.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --width  number; required — Target frame width.
  --height  number; required — Target frame height.
  --animation  string — Optional animation group filter.
  --start-index  number — Optional first frame index.
  --count  number — Optional number of frames.
  --indices  object — Optional object with frame indices.
  --filter  string — nearest or smooth; default nearest.
  --preserve-anchor  boolean  (--no-preserve-anchor sets false) — Keep pivot world position while resizing.
  --pivot-x  number — Override pivot x.
  --pivot-y  number — Override pivot y.
  --update-canvas  boolean  (--no-update-canvas sets false) — Resize document canvas too.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint sprite batch trim



```text
Usage: bangs studio paint sprite batch trim [--target TARGET] [--animation <value>] [--start-index <number>] [--count <number>] [--indices <json>] [--padding <number>] [--alpha-threshold <number>] [--skip-empty]
Access: [write]
Crop transparent borders from selected raster sprite frames as one undoable action.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --animation  string — Optional animation group filter.
  --start-index  number — Optional first frame index.
  --count  number — Optional number of frames.
  --indices  object — Optional object with frame indices.
  --padding  number — Source-pixel padding around alpha bounds.
  --alpha-threshold  number — Ignore alpha at or below 0..254.
  --skip-empty  boolean  (--no-skip-empty sets false) — Skip empty frames instead of failing.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint sprite export frames



```text
Usage: bangs studio paint sprite export frames [--target TARGET] --path <value> [--animation <value>] [--start-index <number>] [--count <number>] [--indices <json>] [--pattern <value>] [--animation-folders] [--render-mode <value>] [--width <number>] [--height <number>] [--overwrite]
Access: [write]
Write selected sprite frames as PNG files to a Bangstick workspace path, optionally creating animation folders, and return exported file information.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --path  string; required — Workspace output directory.
  --animation  string — Optional animation group filter.
  --start-index  number — Optional first frame index.
  --count  number — Optional number of frames.
  --indices  object — Optional object with frame indices.
  --pattern  string — Frame file pattern; default frame_{animation_index:02}.png.
  --animation-folders  boolean  (--no-animation-folders sets false) — Create per-animation subfolders; default true.
  --render-mode  string — auto, source, or canvas.
  --width  number — Optional canvas export width.
  --height  number — Optional canvas export height.
  --overwrite  boolean  (--no-overwrite sets false) — Overwrite existing frame files.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio paint sprite export frames 'PATH'
```



## bangs studio paint sprite export manifest



```text
Usage: bangs studio paint sprite export manifest [--target TARGET] --path <value> [--animation <value>] [--start-index <number>] [--count <number>] [--indices <json>] [--pattern <value>] [--animation-folders] [--pivot-x <number>] [--pivot-y <number>] [--overwrite]
Access: [write]
Write the current sprite manifest JSON to an exact Bangstick workspace path and return the saved file information.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --path  string; required — Workspace .json output path.
  --animation  string — Optional animation group filter.
  --start-index  number — Optional first frame index.
  --count  number — Optional number of frames.
  --indices  object — Optional object with frame indices.
  --pattern  string — Frame file pattern used by corresponding frame export.
  --animation-folders  boolean  (--no-animation-folders sets false) — Represent tagged frames in animation subfolders.
  --pivot-x  number — Override normalized pivot x.
  --pivot-y  number — Override normalized pivot y.
  --overwrite  boolean  (--no-overwrite sets false) — Overwrite existing manifest.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio paint sprite export manifest 'PATH'
```



## bangs studio paint sprite frame list



```text
Usage: bangs studio paint sprite frame list [--target TARGET] [--animation <value>] [--start-index <number>] [--count <number>] [--indices <json>] [--compact]
Access: [read]
List sprite frame layers in frame order.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --animation  string — Optional animation group filter.
  --start-index  number — Optional first frame index.
  --count  number — Optional frame count.
  --indices  object — Optional object with frame indices.
  --compact  boolean  (--no-compact sets false) — Return compact frame summaries.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint sprite manifest



```text
Usage: bangs studio paint sprite manifest [--target TARGET] [--animation <value>] [--start-index <number>] [--count <number>] [--indices <json>] [--pattern <value>] [--animation-folders] [--pivot-x <number>] [--pivot-y <number>]
Access: [read]
Return sprite frame and animation metadata including file names, source rects, pivots, and durations.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --animation  string — Optional animation group filter.
  --start-index  number — Optional first frame index.
  --count  number — Optional number of frames.
  --indices  object — Optional object with frame indices.
  --pattern  string — Frame file pattern using index, animation_index, animation, and name tokens.
  --animation-folders  boolean  (--no-animation-folders sets false) — Place tagged frames in animation subfolders.
  --pivot-x  number — Override normalized pivot x.
  --pivot-y  number — Override normalized pivot y.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint sprite normalize frames



```text
Usage: bangs studio paint sprite normalize frames [--target TARGET] [--width <number>] [--height <number>] [--padding <number>] [--alpha-threshold <number>] [--single-visible] [--update-canvas] [--animation <value>] [--start-index <number>] [--count <number>] [--indices <json>] [--pivot-x <number>] [--pivot-y <number>]
Access: [write]
Align raster frame visible bounds to a shared bottom-center anchor and optionally resize the canvas.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --width  number — Optional target frame width.
  --height  number — Optional target frame height.
  --padding  number — Padding around visible frame bounds.
  --alpha-threshold  number — Alpha threshold 0..254.
  --single-visible  boolean  (--no-single-visible sets false) — Leave only first frame visible.
  --update-canvas  boolean  (--no-update-canvas sets false) — Resize document canvas to normalized frame size.
  --animation  string — Optional animation group filter.
  --start-index  number — Optional first frame index.
  --count  number — Optional number of frames.
  --indices  object — Optional object with frame indices.
  --pivot-x  number — Override normalized pivot x.
  --pivot-y  number — Override normalized pivot y.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint sprite sheet data url



```text
Usage: bangs studio paint sprite sheet data url [--target TARGET] [--columns <number>] [--cell-width <number>] [--cell-height <number>] [--gap <number>] [--background <value>]
Access: [read]
Pack sprite frames into a PNG sprite sheet and return a bounded Data URL.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --columns  number — Sheet columns.
  --cell-width  number — Cell width; defaults to document width.
  --cell-height  number — Cell height; defaults to document height.
  --gap  number — Gap between cells.
  --background  string — Optional #RRGGBB background.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint sprite sheet export



```text
Usage: bangs studio paint sprite sheet export [--target TARGET] [--name <value>] [--columns <number>] [--cell-width <number>] [--cell-height <number>] [--gap <number>] [--background <value>]
Access: [write]
Pack sprite frames into a PNG sprite sheet and request a browser download; use workspace export commands when a confirmed reusable path is required.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --name  string — Output filename.
  --columns  number — Sheet columns.
  --cell-width  number — Cell width; defaults to document width.
  --cell-height  number — Cell height; defaults to document height.
  --gap  number — Gap between cells.
  --background  string — Optional #RRGGBB background.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint sprite slice grid



```text
Usage: bangs studio paint sprite slice grid [--target TARGET] [--id <number>] --cell-width <number> --cell-height <number> [--columns <number>] [--rows <number>] [--start-x <number>] [--start-y <number>] [--gap-x <number>] [--gap-y <number>] [--skip-empty] [--remove-source] [--name-prefix <value>]
Access: [write]
Slice the selected unscaled raster sprite sheet into frame layers.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --id  number — Optional source layer id.
  --cell-width  number; required — Cell width in source pixels.
  --cell-height  number; required — Cell height in source pixels.
  --columns  number — Optional column count.
  --rows  number — Optional row count.
  --start-x  number — Source x offset.
  --start-y  number — Source y offset.
  --gap-x  number — Horizontal gap in source pixels.
  --gap-y  number — Vertical gap in source pixels.
  --skip-empty  boolean  (--no-skip-empty sets false) — Skip fully transparent cells.
  --remove-source  boolean  (--no-remove-source sets false) — Remove source sheet after slicing.
  --name-prefix  string — Frame name prefix.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint sprite validate



```text
Usage: bangs studio paint sprite validate [--target TARGET]
Access: [read]
Validate sprite frame indices, animation indices, raster types, dimensions, pivots, durations, loop consistency, and frame-size consistency.

Subcommands:
  export  [read]  Validate manifest frame paths and exported PNG dimensions; optionally compare every exported…; bangs studio paint sprite validate export --help
Run `bangs studio paint sprite validate <command> --help` for subcommand options.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint sprite validate export



```text
Usage: bangs studio paint sprite validate export [--target TARGET] --path <value> [--manifest-path <value>] [--source-path <value>]
Access: [read]
Validate manifest frame paths and exported PNG dimensions; optionally compare every exported frame pixel-for-pixel with sourceRect pixels from a source PNG.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --path  string; required — Workspace output root containing exported frames.
  --manifest-path  string — Optional manifest path; default <path>/manifest.json.
  --source-path  string — Optional source PNG path for pixel-by-pixel sourceRect validation.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio paint sprite validate export 'PATH'
```
