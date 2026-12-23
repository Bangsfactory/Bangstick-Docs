# studio-paint-ai · Bangstick CLI

[All commands](../docs/en/commands.md) · [한국어](../docs/ko/commands.md)

The blocks below describe syntax. Replace placeholders and check the installed help before running a command.


## bangs studio paint ai apply



```text
Usage: bangs studio paint ai apply [--target TARGET] [--mask-reviewed]
Access: [write]
Apply the active background, face, photo or erase preview as one Undo transaction. Expansion and upscale use separate PNG export; all edited masks must be reviewed.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --mask-reviewed  boolean  (--no-mask-reviewed sets false) — true only AFTER checking the selected face/photo/restoration mask. Does not bypass missing/stale result checks.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint ai background mask



```text
Usage: bangs studio paint ai background mask [--target TARGET] [--x <number>] [--y <number>] [--radius <number>] [--mode <value>]
Access: [write]
Keep/remove a circular region in the completed portrait matte. Requires background remove analysis first; run background preview afterward. No automatic model download.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --x  number — X in ORIGINAL selected-image pixels (not canvas/zoomed coordinates).
  --y  number — Y in ORIGINAL selected-image pixels.
  --radius  number — Radius in source pixels; default 10, from 1 up to half the shorter side.
  --mode  string — keep|remove (default remove).
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint ai background preview



```text
Usage: bangs studio paint ai background preview [--target TARGET]
Access: [write]
Refresh the current edited matte/background without re-running the model or losing brush corrections. With no matte, starts background analysis and returns its job status.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint ai background remove



```text
Usage: bangs studio paint ai background remove [--target TARGET]
Access: [write]
Start portrait background removal for the active image layer; return a job ID. Poll ai status, then use ai apply to commit. Original remains unchanged.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint ai background settings



```text
Usage: bangs studio paint ai background settings [--target TARGET] [--background <value>] [--color <value>]
Access: [write]
Set transparent or solid background without applying pixels. Refresh background preview before apply.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --background  string — transparent|solid; defaults to solid when color is supplied, otherwise transparent.
  --color  string — Solid hex #RRGGBB; default white.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint ai batch cancel



```text
Usage: bangs studio paint ai batch cancel [--target TARGET] [--job-id <value>]
Access: [write]
Cancel remaining exports. Completed output files remain intact.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --job-id  string — Expected current batch job ID.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint ai batch start



```text
Usage: bangs studio paint ai batch start [--target TARGET] --paths <json> --output <value> [--preset <value>] [--preset-path <value>]
Access: [write]
Sequentially export up to 100 colour/detail photos into a new job subfolder. Never touches open documents or overwrites inputs. Face/manual coordinates are not supported.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --paths  array; required — Workspace PNG/JPEG/WebP paths.
  --output  string; required — Existing workspace output directory.
  --preset  string — Built-in preset name.
  --preset-path  string — Managed .bretouch.json path.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint ai batch status



```text
Usage: bangs studio paint ai batch status [--target TARGET]
Access: [read]
Read this window-owned export job and result paths.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint ai blemish accept



```text
Usage: bangs studio paint ai blemish accept [--target TARGET] --ids <json>
Access: [write]
Explicitly select candidate IDs for restoration; does not modify the document.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --ids  array; required — IDs from the current candidate list.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint ai blemish clear



```text
Usage: bangs studio paint ai blemish clear [--target TARGET]
Access: [write]
Clear selected spots and proposed candidates without editing source pixels.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint ai blemish mark



```text
Usage: bangs studio paint ai blemish mark [--target TARGET] --x <number> --y <number> [--radius <number>] [--face <number>] [--analysis-id <value>]
Access: [write]
Mark a manual spot on the selected face. Coordinates/radius are original image pixels.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --x  number; required — X in ORIGINAL source-image pixels; required for a mark, not clear.
  --y  number; required — Y in ORIGINAL source-image pixels; required for a mark, not clear.
  --radius  number — 1..12% of shorter edge.
  --face  number — Validated face parameter; see operation description.
  --analysis-id  string — Validated analysis_id parameter; see operation description.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint ai blemish preview



```text
Usage: bangs studio paint ai blemish preview [--target TARGET] [--face <number>] [--amount <number>] [--mask-reviewed] [--analysis-id <value>]
Access: [write]
Preview local patch healing of selected spots; apply requires mask review.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --face  number — Current analysis face ID.
  --amount  number — 0..100 effect strength.
  --mask-reviewed  boolean  (--no-mask-reviewed sets false) — True only after reviewing the permitted region.
  --analysis-id  string — Expected analysis ID; stale IDs are rejected.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint ai blemish propose



```text
Usage: bangs studio paint ai blemish propose [--target TARGET] [--face <number>] [--limit <number>]
Access: [write]
Suggest dark local-contrast spots. Does not classify skin conditions or remove anything automatically.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --face  number — Validated face parameter; see operation description.
  --limit  number — 1..64 candidates.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint ai cancel



```text
Usage: bangs studio paint ai cancel [--target TARGET]
Access: [write]
Cancel/discard the active background, face, photo or restoration preview and owned model job. Does not edit source pixels, cancel shared downloads, or cancel an unrelated batch.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint ai capabilities



```text
Usage: bangs studio paint ai capabilities [--target TARGET]
Access: [read]
List actual implementations and unavailable advanced features; never installs a model.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint ai color reference



```text
Usage: bangs studio paint ai color reference [--target TARGET] --path <value>
Access: [write]
Read one workspace reference photo for global colour statistics; no upload.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --path  string; required — Exact managed workspace path (/Users/...).
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio paint ai color reference 'PATH'
```



## bangs studio paint ai darkcircles preview



```text
Usage: bangs studio paint ai darkcircles preview [--target TARGET] [--face <number>] [--amount <number>] [--mask-reviewed] [--analysis-id <value>]
Access: [write]
Preview local under-eye tone correction, not face regeneration.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --face  number — Current analysis face ID.
  --amount  number — 0..100 effect strength.
  --mask-reviewed  boolean  (--no-mask-reviewed sets false) — True only after reviewing the permitted region.
  --analysis-id  string — Expected analysis ID; stale IDs are rejected.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint ai eyes preview



```text
Usage: bangs studio paint ai eyes preview [--target TARGET] [--face <number>] [--amount <number>] [--mask-reviewed] [--analysis-id <value>]
Access: [write]
Preview conservative eye-white colour correction; geometric mask requires review.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --face  number — Current analysis face ID.
  --amount  number — 0..100 effect strength.
  --mask-reviewed  boolean  (--no-mask-reviewed sets false) — True only after reviewing the permitted region.
  --analysis-id  string — Expected analysis ID; stale IDs are rejected.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint ai face analyze



```text
Usage: bangs studio paint ai face analyze [--target TARGET]
Access: [write]
Analyze faces in the active raster layer with the approved shared Model Hub recipe. Weights install only after explicit model-install approval.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint ai face list



```text
Usage: bangs studio paint ai face list [--target TARGET]
Access: [write]
Collect the owned face analysis and list face IDs, confidence and boxes. No image or full landmark arrays are returned.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint ai face mask



```text
Usage: bangs studio paint ai face mask [--target TARGET] [--x <number>] [--y <number>] [--radius <number>] [--mode <value>] [--clear]
Access: [write]
Refine the currently selected face mask. Restoring stays inside its protected facial region. Invalidates preview and mask review; no source pixel edits.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --x  number — X in ORIGINAL selected-image pixels (not canvas/zoomed coordinates).
  --y  number — Y in ORIGINAL selected-image pixels.
  --radius  number — Radius in source pixels; default 10, from 1 up to half the shorter side.
  --mode  string — add restores permitted region; remove excludes it (default remove).
  --clear  boolean  (--no-clear sets false) — true clears manual strokes and restores the analyzed mask; coordinates then omitted.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint ai face select



```text
Usage: bangs studio paint ai face select [--target TARGET] --face <number> [--analysis-id <value>]
Access: [write]
Select one face from the current analysis. Does not edit the document.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --face  number; required — Current analysis face ID.
  --analysis-id  string — Reject when this analysis ID is stale.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio paint ai face select FACE
```



## bangs studio paint ai makeup preview



```text
Usage: bangs studio paint ai makeup preview [--target TARGET] [--face <number>] [--amount <number>] [--mask-reviewed] [--analysis-id <value>] [--kind <value>] [--color <value>]
Access: [write]
Preview lip or cheek colour on one analysed face.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --face  number — Current analysis face ID.
  --amount  number — 0..100 effect strength.
  --mask-reviewed  boolean  (--no-mask-reviewed sets false) — True only after reviewing the permitted region.
  --analysis-id  string — Expected analysis ID; stale IDs are rejected.
  --kind  string — lipstick|blush
  --color  string — #RRGGBB
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint ai model install



```text
Usage: bangs studio paint ai model install [--target TARGET] --accept-license [--feature <value>]
Access: [write; approval]
Install only the explicitly selected pinned model through the existing Model Hub after acceptance of its displayed license and download size. Reuse existing installation.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --accept-license  boolean; required  (--no-accept-license sets false) — Must be true only after explicit approval of the selected model and its displayed license terms.
  --feature  string — background|face|regions|upscale|restore; default background.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint ai panel



```text
Usage: bangs studio paint ai panel [--target TARGET] [--open]
Access: [write]
Show/hide AI retouch controls. Opening does not install models or generate a result; hiding retains the preview but restores normal canvas display.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --open  boolean  (--no-open sets false) — true opens; false hides. Omit to read panel state.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint ai photo heal mark



```text
Usage: bangs studio paint ai photo heal mark [--target TARGET] --x <number> --y <number> [--radius <number>]
Access: [write]
Mark dust/small object for local patch restoration, original pixel coordinates.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --x  number; required — X in ORIGINAL source-image pixels; required for a mark, not clear.
  --y  number; required — Y in ORIGINAL source-image pixels; required for a mark, not clear.
  --radius  number — Brush radius in ORIGINAL source pixels, not screen pixels.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint ai photo mask



```text
Usage: bangs studio paint ai photo mask [--target TARGET] [--x <number>] [--y <number>] [--radius <number>] [--mode <value>] [--clear]
Access: [write]
Add/remove a circular mask stroke in original source pixel coordinates. Clear removes only current marks.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --x  number — X in ORIGINAL source-image pixels; required for a mark, not clear.
  --y  number — Y in ORIGINAL source-image pixels; required for a mark, not clear.
  --radius  number — Brush radius in ORIGINAL source pixels, not screen pixels.
  --mode  string — add|remove
  --clear  boolean  (--no-clear sets false) — true clears current marks, not document pixels.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint ai photo preview



```text
Usage: bangs studio paint ai photo preview [--target TARGET] [--mode <value>] [--amount <number>] [--color <value>] [--temperature <number>] [--tint <number>] [--exposure <number>] [--contrast <number>] [--saturation <number>] [--mask-reviewed]
Access: [write]
Preview local photo correction. Hair/clothing use manually painted regions, not automatic segmentation.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --mode  string — Operation mode accepted by this feature.
  --amount  number — Effect strength 0..100.
  --color  string — Hex colour #RRGGBB.
  --temperature  number — Colour temperature adjustment -100..100.
  --tint  number — Tint adjustment -100..100.
  --exposure  number — Exposure adjustment -100..100.
  --contrast  number — Contrast adjustment -100..100.
  --saturation  number — Saturation adjustment -100..100.
  --mask-reviewed  boolean  (--no-mask-reviewed sets false) — true only after reviewing the affected region.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint ai photo region



```text
Usage: bangs studio paint ai photo region [--target TARGET] --region <number>
Access: [write]
Select a semantic region in the current image; not an individual-person selector.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --region  number; required — 1 hair, 2 body skin, 3 face skin, 4 clothes.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio paint ai photo region REGION
```



## bangs studio paint ai photo segment



```text
Usage: bangs studio paint ai photo segment [--target TARGET]
Access: [write]
Start optional hair/skin/clothing ONNX segmentation. No silent download; review all proposed masks.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint ai photo select



```text
Usage: bangs studio paint ai photo select [--target TARGET] --mode <value>
Access: [write]
Select a local raster operation before painting a manual mask. No extra model required.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --mode  string; required — color|match|heal|tint|texture|warp|sharpen|denoise
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio paint ai photo select 'MODE'
```



## bangs studio paint ai photo status



```text
Usage: bangs studio paint ai photo status [--target TARGET]
Access: [write]
Read local retouch preview/mask state.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint ai photo warp



```text
Usage: bangs studio paint ai photo warp [--target TARGET] --x <number> --y <number> [--radius <number>] [--dx <number>] [--dy <number>]
Access: [write]
Add bounded local manual displacement. Background in the brushed area may also move; use freeze strokes.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --x  number; required — X in ORIGINAL source-image pixels; required for a mark, not clear.
  --y  number; required — Y in ORIGINAL source-image pixels; required for a mark, not clear.
  --radius  number — Brush radius in ORIGINAL source pixels, not screen pixels.
  --dx  number — Horizontal source-pixel displacement.
  --dy  number — Vertical source-pixel displacement.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint ai preset list



```text
Usage: bangs studio paint ai preset list [--target TARGET]
Access: [read]
List built-in portable colour/detail presets; face coordinates are intentionally excluded.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint ai preset load



```text
Usage: bangs studio paint ai preset load [--target TARGET] [--name <value>] [--path <value>]
Access: [write]
Load a built-in name or .bretouch.json; changes preview settings only.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --name  string — Preset display name.
  --path  string — Exact managed workspace path (/Users/...).
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint ai preset save



```text
Usage: bangs studio paint ai preset save [--target TARGET] --path <value> [--name <value>] [--overwrite]
Access: [write]
Save current portable colour/detail recipe to .bretouch.json; no overwrite unless explicit.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --path  string; required — Exact managed workspace path (/Users/...).
  --name  string — Preset display name.
  --overwrite  boolean  (--no-overwrite sets false) — Validated overwrite parameter; see operation description.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio paint ai preset save 'PATH'
```



## bangs studio paint ai preview fit



```text
Usage: bangs studio paint ai preview fit [--target TARGET]
Access: [write]
Fit the active main preview to its viewport. Does not resize the document or change history.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint ai preview pan



```text
Usage: bangs studio paint ai preview pan [--target TARGET] [--dx <number>] [--dy <number>]
Access: [write]
Pan the current main preview by viewport CSS pixels; constrained to existing editor bounds. Does not move the image layer.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --dx  number — Horizontal offset in CSS pixels, -10000..10000; default 0.
  --dy  number — Vertical offset in CSS pixels, -10000..10000; default 0.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint ai preview status



```text
Usage: bangs studio paint ai preview status [--target TARGET]
Access: [read]
Read display-only main-canvas preview state, feature, mode, split, source/result size and zoom. No inference, polling, installation or image data.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint ai preview view



```text
Usage: bangs studio paint ai preview view [--target TARGET] [--mode <value>] [--split <number>]
Access: [write]
Display original, mask, result or compare on the MAIN canvas. Open ai panel first. Result/compare require a completed feature preview; ordinary save still exports unmodified document pixels.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --mode  string — original|mask|result|compare. Required unless split is supplied.
  --split  number — Original-left/result-right split 0..100. Defaults to compare mode when mode is omitted.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint ai preview zoom



```text
Usage: bangs studio paint ai preview zoom [--target TARGET] --percent <number>
Access: [write]
Set main preview zoom in percent without altering pixels/history. Works for regular and expanded-output preview viewports.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --percent  number; required — 10..800 percent. 100 is editor document scale, or 1:1 output pixels for the separate expanded viewport.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio paint ai preview zoom PERCENT
```



## bangs studio paint ai reshape preview



```text
Usage: bangs studio paint ai reshape preview [--target TARGET] [--face <number>] [--kind <value>] [--strength <number>] [--mask-reviewed] [--analysis-id <value>]
Access: [write]
Preview bounded facial warp. Does not reconstruct background or handle severe occlusion.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --face  number — Validated face parameter; see operation description.
  --kind  string — jaw|cheek|nose|eyes|chin
  --strength  number — -100..100
  --mask-reviewed  boolean  (--no-mask-reviewed sets false) — true only after reviewing the affected region.
  --analysis-id  string — Validated analysis_id parameter; see operation description.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint ai restore export



```text
Usage: bangs studio paint ai restore export [--target TARGET] --path <value>
Access: [write]
Save reviewed restoration/expanded pixels to a NEW PNG path, never overwrite the input. The open document is unchanged.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --path  string; required — Managed /Users/... .png destination.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio paint ai restore export 'PATH'
```



## bangs studio paint ai restore mask



```text
Usage: bangs studio paint ai restore mask [--target TARGET] [--x <number>] [--y <number>] [--radius <number>] [--mode <value>] [--clear]
Access: [write]
Paint erase/protection strokes in decoded source pixels; no automatic object selection.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --x  number — X in ORIGINAL source-image pixels; required for a mark, not clear.
  --y  number — Y in ORIGINAL source-image pixels; required for a mark, not clear.
  --radius  number — Source pixel radius.
  --mode  string — add|remove
  --clear  boolean  (--no-clear sets false) — true clears current marks, not document pixels.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint ai restore preview



```text
Usage: bangs studio paint ai restore preview [--target TARGET] [--mask-reviewed] [--left <number>] [--right <number>] [--top <number>] [--bottom <number>]
Access: [write]
Run the optional 512px LaMa mask-completion model. Source pixels outside the erase mask are preserved. Expansion exports a new PNG, not text-guided generation.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --mask-reviewed  boolean  (--no-mask-reviewed sets false) — true only after reviewing the affected region.
  --left  number — Integer border pixels 0..256 for expand mode.
  --right  number — Integer border pixels 0..256 for expand mode.
  --top  number — Integer border pixels 0..256 for expand mode.
  --bottom  number — Integer border pixels 0..256 for expand mode.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint ai restore select



```text
Usage: bangs studio paint ai restore select [--target TARGET] [--mode <value>]
Access: [write]
Select erase or expand; does not infer, download or edit the document.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --mode  string — erase|expand; default erase
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint ai restore status



```text
Usage: bangs studio paint ai restore status [--target TARGET]
Access: [write]
Read owned restore task and preview status. Does not download or start inference.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint ai skin preview



```text
Usage: bangs studio paint ai skin preview [--target TARGET] [--face <number>] [--smooth <number>] [--tone <number>] [--mask-reviewed] [--analysis-id <value>]
Access: [write]
Preview conservative skin smoothing/tone from the unchanged original. Review/exclude hair, masks and beard before applying.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --face  number — Select one face from the current analysis.
  --smooth  number — 0..100 smoothing.
  --tone  number — 0..100 local tone evenness, not automatic whitening.
  --mask-reviewed  boolean  (--no-mask-reviewed sets false) — True only after reviewing the proposed editable skin region.
  --analysis-id  string — Expected analysis ID.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint ai status



```text
Usage: bangs studio paint ai status [--target TARGET] [--feature <value>]
Access: [write]
Read shared model and active-feature status. Photo/restore status may collect a completed owned result into preview memory; never installs a model or edits source pixels.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --feature  string — background|face|photo|restore. Omit for the active AI editor.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint ai teeth preview



```text
Usage: bangs studio paint ai teeth preview [--target TARGET] [--face <number>] [--amount <number>] [--mask-reviewed] [--analysis-id <value>]
Access: [write]
Preview teeth colour correction; rejects closed/uncertain mouth.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --face  number — Current analysis face ID.
  --amount  number — 0..100 effect strength.
  --mask-reviewed  boolean  (--no-mask-reviewed sets false) — True only after reviewing the permitted region.
  --analysis-id  string — Expected analysis ID; stale IDs are rejected.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint ai type list



```text
Usage: bangs studio paint ai type list [--target TARGET]
Access: [read]
List the same supported retouch type IDs and labels shown in the Paint selector. No model requests.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint ai type select



```text
Usage: bangs studio paint ai type select [--target TARGET] --type <value>
Access: [write]
Select one exact type from ai type list. Invalidates obsolete preview/region state as the UI does; does not render, install, or edit source pixels.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --type  string; required — Exact type ID such as face:skin, photo:color, restore:erase or photo:upscale.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio paint ai type select 'TYPE'
```



## bangs studio paint ai upscale export



```text
Usage: bangs studio paint ai upscale export [--target TARGET] --path <value>
Access: [write]
Save the completed 2x PNG to a new workspace path; never overwrite.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --path  string; required — Exact managed workspace path (/Users/...).
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio paint ai upscale export 'PATH'
```



## bangs studio paint ai upscale preview



```text
Usage: bangs studio paint ai upscale preview [--target TARGET]
Access: [write]
Start optional tiled Real-ESRGAN 2x. Input must be 32..1024px each side. Document remains unchanged.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```
