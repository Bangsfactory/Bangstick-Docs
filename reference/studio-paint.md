# studio-paint · Bangstick CLI

[All commands](../docs/en/commands.md) · [한국어](../docs/ko/commands.md)

The blocks below describe syntax. Replace placeholders and check the installed help before running a command.


## bangs studio paint animation info



```text
Usage: bangs studio paint animation info [--target TARGET]
Access: [read]
Return animation playback state, default duration and ordered frame durations.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint animation play



```text
Usage: bangs studio paint animation play [--target TARGET] [--start-index <number>] [--default-duration <number>]
Access: [write]
Play ordered animation frames using per-frame duration metadata with default fallback.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --start-index  number — Optional starting frame index.
  --default-duration  number — Optional fallback duration in milliseconds.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint animation set default duration



```text
Usage: bangs studio paint animation set default duration [--target TARGET] --duration <number>
Access: [write]
Set fallback frame duration in milliseconds for frames without explicit duration metadata.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --duration  number; required — Duration in milliseconds, 16..60000.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio paint animation set default duration DURATION
```



## bangs studio paint animation set frame duration



```text
Usage: bangs studio paint animation set frame duration [--target TARGET] [--id <number>] [--index <number>] --duration <number>
Access: [write]
Set per-frame duration metadata used by animation playback.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --id  number — Optional frame layer id.
  --index  number — Optional frame index; takes precedence over id.
  --duration  number; required — Duration in milliseconds, 16..60000.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio paint animation set frame duration DURATION
```



## bangs studio paint animation stop



```text
Usage: bangs studio paint animation stop [--target TARGET] [--show-all]
Access: [write]
Stop animation playback, optionally making all layers visible.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --show-all  boolean  (--no-show-all sets false) — Make all layers visible when stopping.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint canvas resize



```text
Usage: bangs studio paint canvas resize [--target TARGET] --width <number> --height <number> [--relative] [--anchor <value>] [--extension <value>]
Access: [write]
Resize the canvas without resampling layers. Width and height are absolute pixels by default, or signed deltas with relative=true. Choose one of nine anchors and an extension fill.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --width  number; required — Absolute width in pixels, or signed width delta when relative=true.
  --height  number; required — Absolute height in pixels, or signed height delta when relative=true.
  --relative  boolean  (--no-relative sets false) — Treat width and height as signed changes to current dimensions. Defaults to false.
  --anchor  string — top-left, top, top-right, left, center, right, bottom-left, bottom or bottom-right. Defaults to top-left.
  --extension  string — Document background, Transparent, White, Black, Foreground or Background. Defaults to Document background; controls newly added canvas area.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint doc export



```text
Usage: bangs studio paint doc export [--target TARGET] [--format <value>] [--name <value>] [--quality <number>]
Access: [write]
Request a browser PNG/JPG/WebP download only; disk save is not confirmed. Prefer doc save path for reliable Bangstick workspace output.

Subcommands:
  psd  [write]  Write an 8-bit RGB PSD interchange copy.; subcommands: bangs studio paint doc export psd --help
Run `bangs studio paint doc export <command> --help` for subcommand options.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --format  string — format
  --name  string — name
  --quality  number — quality
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint doc export psd



```text
Usage: bangs studio paint doc export psd [--target TARGET] --path <value> [--flatten] [--allow-lossy] [--overwrite]
Access: [write]
Write an 8-bit RGB PSD interchange copy. Eligible unchanged imported text, vector masks and Smart Object metadata are retained; edited or unsupported content requires explicit allow_lossy approval for rasterization. Keep .bpaint for Paint editing.

Subcommands:
  source  [write]  Write the exact retained original PSD/PSB import bytes from a source group, including its…; bangs studio paint doc export psd source --help
Run `bangs studio paint doc export psd <command> --help` for subcommand options.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --path  string; required — Bangstick workspace path, such as /Users/Desktop/image.psd.
  --flatten  boolean  (--no-flatten sets false) — Flatten the exported copy; default false.
  --allow-lossy  boolean  (--no-allow-lossy sets false) — Approve rasterizing text, vectors, effects and editable transform sources; default false.
  --overwrite  boolean  (--no-overwrite sets false) — Replace an existing destination only when true; default false.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio paint doc export psd 'PATH'
```



## bangs studio paint doc export psd source



```text
Usage: bangs studio paint doc export psd source [--target TARGET] --path <value> --group-id <number> [--overwrite]
Access: [write]
Write the exact retained original PSD/PSB import bytes from a source group, including its original metadata and color precision. This excludes current document edits and does not change the project path or saved state.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --path  string; required — Destination workspace path with the original .psd or .psb extension.
  --group-id  number; required — Positive integer ID of the imported group containing the preserved original.
  --overwrite  boolean  (--no-overwrite sets false) — Replace an existing destination only when true; default false.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint doc import psd



```text
Usage: bangs studio paint doc import psd [--target TARGET] --path <value> [--flatten] [--allow-lossy]
Access: [write]
Import a PSD/PSB into a new group in one undo step. Working pixels are RGB8. A bounded original source is retained when it fits; CMYK/high-bit and unsupported working-copy conversions need explicit allow_lossy approval. flatten uses the saved composite.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --path  string; required — Bangstick workspace path, such as /Users/Desktop/image.psd.
  --flatten  boolean  (--no-flatten sets false) — Import the saved composite instead of individual layers; default false.
  --allow-lossy  boolean  (--no-allow-lossy sets false) — Explicitly approve listed color-depth and metadata conversions; default false.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio paint doc import psd 'PATH'
```



## bangs studio paint doc info



```text
Usage: bangs studio paint doc info [--target TARGET]
Access: [read]
Read canvas size, active layer, selectedLayerIds, layer count, selection and compact history state without changing the document.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint doc new



```text
Usage: bangs studio paint doc new [--target TARGET] --width <number> --height <number> [--transparent]
Access: [write]
Create a blank document at exact width and height, optionally transparent; this replaces the current editor document.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --width  number; required — width
  --height  number; required — height
  --transparent  boolean  (--no-transparent sets false) — transparent
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint doc open data url



```text
Usage: bangs studio paint doc open data url [--target TARGET] --data <value> [--name <value>]
Access: [write]
Decode a PNG/JPEG/WebP Data URL and insert it as a new raster layer; use doc open path for workspace files.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --data  string; required — PNG/JPEG/WebP base64 Data URL; at most 8 MiB
  --name  string
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio paint doc open data url 'DATA'
```



## bangs studio paint doc open layered path



```text
Usage: bangs studio paint doc open layered path [--target TARGET] --path <value>
Access: [write]
Open a validated editable .bpaint project from a workspace path. Legacy JSON and bounded gzip projects are supported: file size up to 32 MiB, gzip-decoded JSON up to 64 MiB. Studio associates a successful open with its save target; failed validation preserves the previous document.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --path  string; required — Visible Bangstick workspace .bpaint path.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio paint doc open layered path 'PATH'
```



## bangs studio paint doc open path



```text
Usage: bangs studio paint doc open path [--target TARGET] --path <value> [--name <value>]
Access: [write]
Read a PNG/JPG/WebP from a Bangstick workspace path and insert it as a raster layer; host OS paths are rejected.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --path  string; required — Visible Bangstick workspace path.
  --name  string — Optional imported layer name.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio paint doc open path 'PATH'
```



## bangs studio paint doc psd info



```text
Usage: bangs studio paint doc psd info [--target TARGET] --path <value>
Access: [read]
Read PSD/PSB dimensions, source bit depth, color mode, layer count and conversion warnings without editing the document.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --path  string; required — Bangstick workspace path, such as /Users/Desktop/image.psd.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio paint doc psd info 'PATH'
```



## bangs studio paint doc quick load



```text
Usage: bangs studio paint doc quick load [--target TARGET]
Access: [write]
Restore the validated layered document from browser Quick Save localStorage; this replaces the current editor document.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint doc quick save



```text
Usage: bangs studio paint doc quick save [--target TARGET]
Access: [write]
Save the layered document to browser localStorage only, limited to 5 MB; this is not a reusable workspace file.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint doc save data url



```text
Usage: bangs studio paint doc save data url [--target TARGET]
Access: [read]
Return the flattened document as a bounded PNG Data URL without saving a file; fails above the 1 MiB Data URL limit.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint doc save layered



```text
Usage: bangs studio paint doc save layered [--target TARGET] [--name <value>]
Access: [write]
Download the editable layered Paint project as a .bpaint file; for reliable workspace storage prefer doc save layered path.

Subcommands:
  path  [write]  Write the current editable .bpaint project to a workspace path.; bangs studio paint doc save layered path --help
Run `bangs studio paint doc save layered <command> --help` for subcommand options.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --name  string — name
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint doc save layered path



```text
Usage: bangs studio paint doc save layered path [--target TARGET] --path <value> [--overwrite]
Access: [write]
Write the current editable .bpaint project to a workspace path. Large JSON projects use gzip automatically within the 32 MiB file limit and 64 MiB decoded limit. The current document snapshot is captured before asynchronous encoding.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --path  string; required — Visible Bangstick workspace .bpaint path.
  --overwrite  boolean  (--no-overwrite sets false) — Allow replacement of an existing workspace file.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio paint doc save layered path 'PATH'
```



## bangs studio paint doc save path



```text
Usage: bangs studio paint doc save path [--target TARGET] --path <value> [--format <value>] [--quality <number>] [--overwrite]
Access: [write]
Flatten the current document and write PNG/JPG/WebP to an exact Bangstick workspace path; returns the reusable saved path and does not overwrite unless requested.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --path  string; required — Visible Bangstick workspace file path.
  --format  string — Optional png, jpg/jpeg or webp; otherwise inferred from extension.
  --quality  number — JPEG/WebP quality from 0 to 1.
  --overwrite  boolean  (--no-overwrite sets false) — Allow replacement of an existing workspace file.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio paint doc save path 'PATH'
```



## bangs studio paint draw line



```text
Usage: bangs studio paint draw line [--target TARGET] --x1 <number> --y1 <number> --x2 <number> --y2 <number> [--size <number>] [--color <value>] [--opacity <number>] [--name <value>]
Access: [write]
Create an exact vector line between two canvas coordinates.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --x1  number; required — Start x.
  --y1  number; required — Start y.
  --x2  number; required — End x.
  --y2  number; required — End y.
  --size  number — Line width.
  --color  string — Line color #RRGGBB.
  --opacity  number — Layer opacity 0..100.
  --name  string — Optional layer name.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint draw stroke



```text
Usage: bangs studio paint draw stroke [--target TARGET] [--tool <value>] --points <json> [--size <number>] [--color <value>] [--opacity <number>] [--name <value>] [--flow <number>] [--hardness <number>] [--spacing <number>]
Access: [write]
Paint a raster Pencil or Brush stroke on the active pixel or empty layer using canvas-coordinate points. Honors the current selection, pixel/transparency locks and stroke opacity; one undoable stroke.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --tool  string — pencil or brush.
  --points  object; required — Object with items: [[x,y],...], 1..4096 canvas-coordinate pairs. A third per-point size value is rejected; use size.
  --size  number — Brush or pencil diameter in document pixels; defaults to 4 for brush and 1 for pencil.
  --color  string — Stroke color #RRGGBB.
  --opacity  number — Opacity of this stroke from 0 to 100, independent of layer opacity.
  --name  string — Optional history entry label; does not rename or create a layer.
  --flow  number — Paint buildup per dab from 0 to 100. Defaults to the tool setting.
  --hardness  number — Brush edge hardness from 0 to 100. Pencil remains a hard pixel tip.
  --spacing  number — Dab spacing from 1 to 100 percent of tip diameter.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint effect apply



```text
Usage: bangs studio paint effect apply [--target TARGET] --name <value> [--params <json>] [--filter-id <number>]
Access: [write]
Apply a miniPaint effect directly to the active layer.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --name  string; required — Effect name.
  --params  object — Effect parameters.
  --filter-id  number — Optional filter id.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio paint effect apply 'NAME'
```



## bangs studio paint effect list



```text
Usage: bangs studio paint effect list [--target TARGET]
Access: [read]
List registered miniPaint effects and direct command support.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint file open



```text
Usage: bangs studio paint file open [--target TARGET] --path <value>
Access: [write]
Open a managed PNG/JPG/JPEG/WebP file in Studio Paint mode.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --path  string; required — Managed Bangstick workspace image path.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio paint file open 'PATH'
```



## bangs studio paint history info



```text
Usage: bangs studio paint history info [--target TARGET]
Access: [read]
Read undo/redo availability and current history position without changing the document.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint history redo



```text
Usage: bangs studio paint history redo [--target TARGET]
Access: [write]
Redo exactly one editor history step and report whether state changed; do not repeat the write merely to verify it.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint history undo



```text
Usage: bangs studio paint history undo [--target TARGET]
Access: [write]
Undo exactly one editor history step and report whether state changed; do not repeat the write merely to verify it.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint image adjust



```text
Usage: bangs studio paint image adjust [--target TARGET] [--id <number>] [--brightness <number>] [--contrast <number>] [--saturation <number>] [--hue <number>] [--luminance <number>] [--red <number>] [--green <number>] [--blue <number>]
Access: [write]
Apply brightness, contrast, saturation, hue, luminance and RGB corrections to a raster layer in one undoable operation.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --id  number — Optional layer id.
  --brightness  number — -100..100.
  --contrast  number — -100..100.
  --saturation  number — -100..100.
  --hue  number — -180..180.
  --luminance  number — -100..100.
  --red  number — -255..255.
  --green  number — -255..255.
  --blue  number — -255..255.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint image crop



```text
Usage: bangs studio paint image crop [--target TARGET] --x <number> --y <number> --width <number> --height <number> [--delete-cropped-pixels] [--rasterize-vectors]
Access: [write]
Crop or expand the canvas. delete_cropped_pixels cuts raster pixels including rotated images; text/vector/retained sources stay editable unless rasterize_vectors is true. Returns preservedEditableLayerIds; one undo restores all layers.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --x  number; required — Integer crop origin in document pixels; may be negative to expand the canvas.
  --y  number; required — Integer crop origin in document pixels; may be negative to expand the canvas.
  --width  number; required — Width.
  --height  number; required — Height.
  --delete-cropped-pixels  boolean  (--no-delete-cropped-pixels sets false) — Delete cropped pixels instead of preserving content outside the canvas. Defaults to false.
  --rasterize-vectors  boolean  (--no-rasterize-vectors sets false) — With delete_cropped_pixels, explicitly rasterize text, vector and editable-source layers before cropping. Default false preserves them.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint image flip horizontal



```text
Usage: bangs studio paint image flip horizontal [--target TARGET] [--id <number>]
Access: [write]
Flip a raster layer horizontally; optional ID selects the layer, otherwise the active layer is used.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --id  number — id
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint image flip vertical



```text
Usage: bangs studio paint image flip vertical [--target TARGET] [--id <number>]
Access: [write]
Flip a raster layer vertically; optional ID selects the layer, otherwise the active layer is used.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --id  number — id
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint image resize



```text
Usage: bangs studio paint image resize [--target TARGET] --width <number> --height <number> [--mode <value>] [--scope <value>] [--sharpen]
Access: [write]
Resize layers/canvas with the miniPaint resize engine; choose scope/mode explicitly when the default is not intended.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --width  number; required — Target width.
  --height  number; required — Target height.
  --mode  string — lanczos, hermite or basic.
  --scope  string — all or active.
  --sharpen  boolean  (--no-sharpen sets false) — Sharpen after resize.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint image rotate



```text
Usage: bangs studio paint image rotate [--target TARGET] [--id <number>] --angle <number> [--expand-canvas]
Access: [write]
Rotate the selected raster layer by an exact angle and optionally expand the canvas.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --id  number — Optional layer id.
  --angle  number; required — Degrees.
  --expand-canvas  boolean  (--no-expand-canvas sets false) — Expand canvas when needed.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio paint image rotate ANGLE
```



## bangs studio paint image set opacity



```text
Usage: bangs studio paint image set opacity [--target TARGET] [--id <number>] --opacity <number>
Access: [write]
Set opacity for a raster layer; optional ID selects the layer, otherwise the active layer is used.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --id  number — id
  --opacity  number; required — opacity
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio paint image set opacity OPACITY
```



## bangs studio paint image translate



```text
Usage: bangs studio paint image translate [--target TARGET] [--id <number>] --x <number> --y <number>
Access: [write]
Set exact canvas X/Y position for a raster layer; optional ID selects the layer, otherwise the active layer is used.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --id  number — id
  --x  number; required — x
  --y  number; required — y
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint image trim



```text
Usage: bangs studio paint image trim [--target TARGET] [--id <number>] [--remove-white] [--power <number>] [--trim-layer] [--trim-all]
Access: [write]
Trim transparent or optional white borders from the selected raster layer or document using the requested trim scope.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --id  number — Optional layer id.
  --remove-white  boolean  (--no-remove-white sets false) — Treat white as empty.
  --power  number — Tolerance 0..255.
  --trim-layer  boolean  (--no-trim-layer sets false) — Trim active raster.
  --trim-all  boolean  (--no-trim-all sets false) — Trim document borders.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint new



```text
Usage: bangs studio paint new [--target TARGET] [--width <number>] [--height <number>] [--transparent]
Access: [write]
Open a new blank Paint image document inside Studio.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --width  number — Canvas width in pixels; default 512.
  --height  number — Canvas height in pixels; default 512.
  --transparent  boolean  (--no-transparent sets false) — Use a transparent canvas; default true.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint ops apply



```text
Usage: bangs studio paint ops apply [--target TARGET] --operations <json> [--name <value>]
Access: [write]
Execute 1..64 related undoable Paint editor operations in one call and collapse them into one history entry; on failure completed operations roll back. Use bangs batch instead for separate Bangs commands or cross-app orchestration.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --operations  object; required — Object with items array; each item is {command,args}.
  --name  string — Optional transaction history label.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint palette analyze



```text
Usage: bangs studio paint palette analyze [--target TARGET] [--id <number>] [--limit <number>] [--alpha-threshold <number>]
Access: [read]
Count dominant RGB colors on a raster layer while reporting transparency and unique color count.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --id  number — Optional raster layer id.
  --limit  number — Maximum returned colors, 1..256.
  --alpha-threshold  number — Ignore pixels with alpha at or below 0..254.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint palette apply



```text
Usage: bangs studio paint palette apply [--target TARGET] [--id <number>] --palette <json> [--preserve-alpha] [--alpha-threshold <number>]
Access: [write]
Map every nontransparent raster pixel to the nearest supplied palette color.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --id  number — Optional raster layer id.
  --palette  object; required — Object with items: ["#RRGGBB", "#RRGGBBAA", ...].
  --preserve-alpha  boolean  (--no-preserve-alpha sets false) — Preserve each source pixel alpha.
  --alpha-threshold  number — Ignore pixels with alpha at or below 0..254.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint palette quantize



```text
Usage: bangs studio paint palette quantize [--target TARGET] [--id <number>] [--colors <number>] [--alpha-threshold <number>] [--grayscale]
Access: [write]
Reduce a raster layer to a bounded median-cut palette while preserving pixel alpha.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --id  number — Optional raster layer id.
  --colors  number — Target colors, 1..256.
  --alpha-threshold  number — Ignore pixels with alpha at or below 0..254.
  --grayscale  boolean  (--no-grayscale sets false) — Quantize through grayscale luminance.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint pixel get



```text
Usage: bangs studio paint pixel get [--target TARGET] [--id <number>] --x <number> --y <number>
Access: [read]
Read one RGBA pixel from a raster layer using document canvas coordinates.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --id  number — Optional raster layer id.
  --x  number; required — Document canvas x.
  --y  number; required — Document canvas y.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint pixel patch



```text
Usage: bangs studio paint pixel patch [--target TARGET] [--id <number>] --x <number> --y <number> --width <number> --height <number> --pixels <json> [--clear]
Access: [write]
Apply a bounded sparse RGBA pixel patch to a raster layer. Pixel items are [dx,dy,r,g,b,a] relative to x/y.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --id  number — Optional raster layer id.
  --x  number; required — Patch document x.
  --y  number; required — Patch document y.
  --width  number; required — Patch width.
  --height  number; required — Patch height.
  --pixels  object; required — Object with items: [[dx,dy,r,g,b,a],...].
  --clear  boolean  (--no-clear sets false) — Clear patch rectangle before applying edits.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint pixel set



```text
Usage: bangs studio paint pixel set [--target TARGET] [--id <number>] --x <number> --y <number> [--color <value>] [--r <number>] [--g <number>] [--b <number>] [--a <number>]
Access: [write]
Set one raster pixel using document canvas coordinates.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --id  number — Optional raster layer id.
  --x  number; required — Document canvas x.
  --y  number; required — Document canvas y.
  --color  string — Optional #RRGGBB color.
  --r  number — Red byte 0..255 when color is omitted.
  --g  number — Green byte 0..255 when color is omitted.
  --b  number — Blue byte 0..255 when color is omitted.
  --a  number — Alpha byte 0..255.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint save



```text
Usage: bangs studio paint save [--target TARGET]
Access: [write]
Save the active editable Paint project as .bpaint. If the current document is an image, create/adopt the same-basename .bpaint project instead of overwriting the image.

Subcommands:
  as  [write]  Save/update the editable .bpaint project, then create an additional PNG/JPG/JPEG/WebP output…; bangs studio paint save as --help
Run `bangs studio paint save <command> --help` for subcommand options.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint save as



```text
Usage: bangs studio paint save as [--target TARGET] --path <value>
Access: [write]
Save/update the editable .bpaint project, then create an additional PNG/JPG/JPEG/WebP output file without changing the active managed project path.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --path  string; required — Additional PNG/JPG/JPEG/WebP output workspace path. If no .bpaint project exists yet, the same basename is used to create one.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio paint save as 'PATH'
```



## bangs studio paint selection adjust



```text
Usage: bangs studio paint selection adjust [--target TARGET] [--smooth <number>] [--feather <number>] [--contrast <number>] [--shift <number>] [--edge <number>] [--output <value>]
Access: [write]
Apply the same settings as the selection preview in one undo step. Output selection preserves the document save state; layer-mask explicitly creates or replaces the active layer mask. Color-aware smoothing is not semantic hair extraction.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --smooth  number — Smoothing radius in document pixels, 0..100.
  --feather  number — Feather radius in document pixels, 0..250.
  --contrast  number — Edge contrast percent, 0..100.
  --shift  number — Expand (+) or contract (-) in document pixels, -250..250.
  --edge  number — Color-aware smoothing radius in document pixels, 0..32; up to 16 megapixels.
  --output  string — selection (default) or layer-mask. Existing layer masks are replaced only with layer-mask.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint selection clear



```text
Usage: bangs studio paint selection clear [--target TARGET]
Access: [write]
Clear the current selection state without deleting selected pixels.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint selection copy data url



```text
Usage: bangs studio paint selection copy data url [--target TARGET]
Access: [read]
Return the selected raster content as a PNG Data URL without using OS clipboard.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint selection cut data url



```text
Usage: bangs studio paint selection cut data url [--target TARGET] [--id <number>]
Access: [write]
Return selected raster pixels as PNG Data URL, clear them from the layer, and clear the selection.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --id  number — Optional layer id; defaults to active layer.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint selection delete



```text
Usage: bangs studio paint selection delete [--target TARGET] [--id <number>]
Access: [write]
Clear the selected rectangle from a raster layer and clear the selection.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --id  number — Optional layer id; defaults to active layer.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint selection info



```text
Usage: bangs studio paint selection info [--target TARGET]
Access: [read]
Read the current rectangular selection.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint selection paste data url



```text
Usage: bangs studio paint selection paste data url [--target TARGET] --data <value> [--name <value>] [--x <number>] [--y <number>]
Access: [write]
Insert PNG/JPEG/WebP Data URL as a raster layer, optionally at canvas coordinates.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --data  string; required — PNG/JPEG/WebP base64 Data URL.
  --name  string — Optional layer name.
  --x  number — Optional canvas x.
  --y  number — Optional canvas y.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio paint selection paste data url 'DATA'
```



## bangs studio paint selection refine



```text
Usage: bangs studio paint selection refine [--target TARGET] [--operation <value>] [--radius <number>]
Access: [write]
Refine the current selection with feather, expand, contract, border or smooth. Radius is 0..250 document pixels; preserves partial alpha and records one selection Undo.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --operation  string — feather (default), expand, contract, border, or smooth.
  --radius  number — Radius in document pixels, 0..250; default 3.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint selection select all



```text
Usage: bangs studio paint selection select all [--target TARGET]
Access: [write]
Select the entire canvas.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint selection set rect



```text
Usage: bangs studio paint selection set rect [--target TARGET] --x <number> --y <number> --width <number> --height <number>
Access: [write]
Set a canvas-coordinate selection rectangle while preserving the current editing tool.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --x  number; required — Left coordinate.
  --y  number; required — Top coordinate.
  --width  number; required — Selection width.
  --height  number; required — Selection height.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint selection to layer



```text
Usage: bangs studio paint selection to layer [--target TARGET] [--name <value>]
Access: [write]
Create a new raster layer from the selected rectangle and clear the selection.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --name  string — Optional new layer name.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint shape create



```text
Usage: bangs studio paint shape create [--target TARGET] --type <value> --x <number> --y <number> --width <number> --height <number> [--rotate <number>] [--opacity <number>] [--params <json>] [--color <value>] [--size <number>] [--name <value>]
Access: [write]
Create a supported miniPaint vector shape by canvas bounds and optional existing shape parameters.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --type  string; required — Shape type from shape list.
  --x  number; required — Left canvas coordinate.
  --y  number; required — Top canvas coordinate.
  --width  number; required — Shape width.
  --height  number; required — Shape height.
  --rotate  number — Rotation degrees.
  --opacity  number — Layer opacity 0..100.
  --params  object — Overrides for existing shape parameters.
  --color  string — Color for line-like shapes.
  --size  number — Width for line-like shapes.
  --name  string — Optional layer name.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint shape list



```text
Usage: bangs studio paint shape list [--target TARGET]
Access: [read]
List miniPaint shape tools and whether direct command creation is supported.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint state



```text
Usage: bangs studio paint state [--target TARGET] [--detail <value>]
Access: [read]
Return one compact LLM-oriented snapshot of document, active layer, selection, tool, history and sprite summary; prefer this when broad current state is needed.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --detail  string — summary, layers, sprite, tool, or all; default summary.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint text create



```text
Usage: bangs studio paint text create [--target TARGET] --text <value> [--x <number>] [--y <number>] [--width <number>] [--height <number>] [--rotate <number>] [--style <json>] [--name <value>]
Access: [write]
Create a vector text layer directly from text and style data.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --text  string; required — Text content.
  --x  number — Canvas x.
  --y  number — Canvas y.
  --width  number — Optional text box width.
  --height  number — Optional text box height.
  --rotate  number — Rotation degrees.
  --style  object — Text style: family,size,bold,italic,underline,strikethrough,fill_color,stroke_color,stroke_size,kerning,leading.
  --name  string — Optional layer name.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio paint text create 'TEXT'
```



## bangs studio paint text update



```text
Usage: bangs studio paint text update [--target TARGET] [--id <number>] [--text <value>] [--x <number>] [--y <number>] [--width <number>] [--height <number>] [--rotate <number>] [--style <json>] [--name <value>]
Access: [write]
Replace text/style and optionally change geometry on an existing text layer.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --id  number — Optional text layer id; defaults to active layer.
  --text  string — Replacement text.
  --x  number — Canvas x.
  --y  number — Canvas y.
  --width  number — Text box width.
  --height  number — Text box height.
  --rotate  number — Rotation degrees.
  --style  object — Text style overrides.
  --name  string — Optional layer name.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint tool activate



```text
Usage: bangs studio paint tool activate [--target TARGET] --name <value>
Access: [write]
Activate one tool by exact name; use tool list to discover valid names.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --name  string; required — name
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio paint tool activate 'NAME'
```



## bangs studio paint tool get options



```text
Usage: bangs studio paint tool get options [--target TARGET]
Access: [read]
Read the active tool and its current options without changing editor state.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint tool list



```text
Usage: bangs studio paint tool list [--target TARGET]
Access: [read]
List available miniPaint tools and their command-facing names; use before activating an unfamiliar tool.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint tool set options



```text
Usage: bangs studio paint tool set options [--target TARGET] [--name <value>] [--size <number>] [--pressure] [--color <value>] [--opacity <number>] [--options <json>]
Access: [write]
Set active tool options plus optional global color/opacity in one command; use tool get options to read current values.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --name  string — Optional tool name.
  --size  number — Common size option.
  --pressure  boolean  (--no-pressure sets false) — Common pressure option.
  --color  string — Color #RRGGBB.
  --opacity  number — Opacity 0..100.
  --options  object — Additional existing tool options.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint view grid set



```text
Usage: bangs studio paint view grid set [--target TARGET] --visible
Access: [write]
Show or hide the editor grid; this changes only view state, not document pixels.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --visible  boolean; required  (--no-visible sets false) — visible
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint view guide insert



```text
Usage: bangs studio paint view guide insert [--target TARGET] --axis <value> --position <number>
Access: [write]
Insert a horizontal or vertical guide at an exact canvas position; this changes view/editor state only.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --axis  string; required — axis
  --position  number; required — position
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint view guide remove all



```text
Usage: bangs studio paint view guide remove all [--target TARGET]
Access: [write]
Remove all editor guides without changing document pixels.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint view guide update



```text
Usage: bangs studio paint view guide update [--target TARGET] --index <number> --position <number>
Access: [write]
Move an existing guide by index to an exact canvas position.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --index  number; required — index
  --position  number; required — position
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint view zoom fit



```text
Usage: bangs studio paint view zoom fit [--target TARGET]
Access: [write]
Fit the canvas into the editor viewport without changing document content.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint view zoom in



```text
Usage: bangs studio paint view zoom in [--target TARGET]
Access: [write]
Increase editor viewport zoom without changing document pixels or layer data.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint view zoom original



```text
Usage: bangs studio paint view zoom original [--target TARGET]
Access: [write]
Set editor viewport to original 100% zoom without changing document content.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint view zoom out



```text
Usage: bangs studio paint view zoom out [--target TARGET]
Access: [write]
Decrease editor viewport zoom without changing document pixels or layer data.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```
