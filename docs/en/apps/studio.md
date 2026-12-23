# Studio

Open a file from the desktop, or launch Studio and choose an editor. Check the tab name and document type before you edit. Text and code, DOCX, spreadsheets, PDF, Paint and Media share the same workspace.

> Which spreadsheet and sheet are active? Show the used range before editing.

## Find it

Workspace · `studio` · `0.9.14`

Check the installed app and its available functions.

```bash
bangs studio --help
bangs open 'studio'
```

For text, code and rich text, open a copy and check the active tab before saving. Choose Open inside the editor, select a file and check the resulting name. After cancellation, verify the original document and unsaved state. Use DOCX commands only with a DOCX tab.



## Try a workflow

[Fix subtitles that appear half a second early](../guides/subtitles.md) · [Render a vertical 1080 × 1920 video](../guides/export.md) · [Resize an image and save a PNG copy](../guides/paint.md) · [Find a clause and cite its PDF page](../guides/pdf.md) · [Read a DOCX without losing formatting](../guides/docx.md) · [Check a worksheet total and export a CSV](../guides/spreadsheet.md)

## Related shell tools

[`bangs open`](../shell/open.md) · [`bangs inspect`](../shell/inspect.md)

## Command reference · 290



### studio diagnostics


| Command | Access | Purpose |
| --- | --- | --- |
| [`studio diagnostics`](../../../reference/studio-diagnostics.md#bangs-studio-diagnostics) | read | Read bounded per-tab mode, open/cancel/rollback and reload events. No filenames, paths or document content. Use after unexpected… |



### studio docx info


| Command | Access | Purpose |
| --- | --- | --- |
| [`studio docx info`](../../../reference/studio-docx.md#bangs-studio-docx-info) | read | Read active DOCX name, dirty state, character count and a short text preview. |



### studio docx replace


| Command | Access | Purpose |
| --- | --- | --- |
| [`studio docx replace text`](../../../reference/studio-docx.md#bangs-studio-docx-replace-text) | write | Replace the active DOCX body with plain-text paragraphs while keeping the DOCX editor active. |



### studio docx text


| Command | Access | Purpose |
| --- | --- | --- |
| [`studio docx text`](../../../reference/studio-docx.md#bangs-studio-docx-text) | read | Read the active DOCX document as normalized plain text for inspection and reasoning. |



### studio media atlas


| Command | Access | Purpose |
| --- | --- | --- |
| [`studio media atlas cancel`](../../../reference/studio-media.md#bangs-studio-media-atlas-cancel) | write | Request atlas cancellation before file commit; keep project and source media unchanged. |
| [`studio media atlas create`](../../../reference/studio-media.md#bangs-studio-media-atlas-create) | write | Queue source/timeline thumbnails + JSON (64 MiB staged output max); return jobId. Playback stays unchanged. |
| [`studio media atlas status`](../../../reference/studio-media.md#bangs-studio-media-atlas-status) | read | Read one atlas job's progress, saved image pages, manifest path or error. |



### studio media audio


| Command | Access | Purpose |
| --- | --- | --- |
| [`studio media audio add`](../../../reference/studio-media.md#bangs-studio-media-audio-add) | write | Add audio on a separate lane from linked original sound; an explicit track overrides automatic placement. |
| [`studio media audio analyze`](../../../reference/studio-media.md#bangs-studio-media-audio-analyze) | read | Measure the full source referenced by an audio clip, not only its trimmed timeline range. |
| [`studio media audio automation apply`](../../../reference/studio-media.md#bangs-studio-media-audio-automation-apply) | write | Bake a source-time volume curve into a WAV revision; use set to keep the curve editable. |
| [`studio media audio automation clear`](../../../reference/studio-media.md#bangs-studio-media-audio-automation-clear) | write | Remove a stored volume curve and restore its recorded original source binding. |
| [`studio media audio automation info`](../../../reference/studio-media.md#bangs-studio-media-audio-automation-info) | read | Read an audio clip's editable volume curve, original source and generated preview path. |
| [`studio media audio automation set`](../../../reference/studio-media.md#bangs-studio-media-audio-automation-set) | write | Store an editable source-time volume curve and regenerate that clip's preview WAV. |
| [`studio media audio crossfade`](../../../reference/studio-media.md#bangs-studio-media-audio-crossfade) | write | Overlap two audio clips with fade-out/fade-in; move the incoming clip to another track if needed. |
| [`studio media audio export`](../../../reference/studio-media.md#bangs-studio-media-audio-export) | write | Mix active timeline audio into a 16-bit PCM WAV; no video is written. |
| [`studio media audio process`](../../../reference/studio-media.md#bangs-studio-media-audio-process) | write | Write a processed WAV revision and replace only the selected audio clip's source binding. |



### studio media clip


| Command | Access | Purpose |
| --- | --- | --- |
| [`studio media clip add`](../../../reference/studio-media.md#bangs-studio-media-clip-add) | write | Import a video plus its decodable original audio as linked timeline clips. |
| [`studio media clip crop`](../../../reference/studio-media.md#bangs-studio-media-clip-crop) | write | Crop a video/image source in percent; provide width and height or reset=true. |
| [`studio media clip duplicate`](../../../reference/studio-media.md#bangs-studio-media-clip-duplicate) | write | Copy selected clips at the playhead, keeping their relative timing and linked audio. |
| [`studio media clip fit`](../../../reference/studio-media.md#bangs-studio-media-clip-fit) | write | Center and size a video/image with contain, cover or native mode; reset rotation to zero. |
| [`studio media clip flip`](../../../reference/studio-media.md#bangs-studio-media-clip-flip) | write | Set horizontal/vertical mirroring on a video/image; provide at least one direction. |
| [`studio media clip info`](../../../reference/studio-media.md#bangs-studio-media-clip-info) | read | Read one clip's source bounds, timing, style, locks, links and playback direction. |
| [`studio media clip link`](../../../reference/studio-media.md#bangs-studio-media-clip-link) | write | Link an already aligned video/audio pair for synchronized timing edits; no automatic alignment. |
| [`studio media clip link info`](../../../reference/studio-media.md#bangs-studio-media-clip-link-info) | read | Read a clip's partner ID, link group and enabled state; not timing measurements. |
| [`studio media clip list`](../../../reference/studio-media.md#bangs-studio-media-clip-list) | read | List filtered, paginated timeline clips with IDs, times and source paths. |
| [`studio media clip move`](../../../reference/studio-media.md#bangs-studio-media-clip-move) | write | Move selected clips together, or insert them and shift destination clips; linked audio follows once. |
| [`studio media clip remove`](../../../reference/studio-media.md#bangs-studio-media-clip-remove) | write | Delete selected clips and linked partners once in one Undo step; keep all source media files. |
| [`studio media clip split`](../../../reference/studio-media.md#bangs-studio-media-clip-split) | write | Split a clip and its linked partner at an absolute timeline time inside the clip. |
| [`studio media clip trim`](../../../reference/studio-media.md#bangs-studio-media-clip-trim) | write | Change source bounds or timeline duration, retaining the clip and its audio/video link. |
| [`studio media clip unlink`](../../../reference/studio-media.md#bangs-studio-media-clip-unlink) | write | Detach a video/audio pair without deleting clips; restore audio temporarily muted by reverse playback. |
| [`studio media clip update`](../../../reference/studio-media.md#bangs-studio-media-clip-update) | write | Edit one clip, or apply common properties to selected clips atomically; use clip move for bulk timing. |



### studio media export


| Command | Access | Purpose |
| --- | --- | --- |
| [`studio media export`](../../../reference/studio-media.md#bangs-studio-media-export) | write | Render MP4/WebM: PCM &lt;=256 MiB, estimated output &lt;=1 GiB. Use export start for a managed job. |
| [`studio media export cancel`](../../../reference/studio-media.md#bangs-studio-media-export-cancel) | write | Request render cancellation before commit; use export status to confirm the final state. |
| [`studio media export start`](../../../reference/studio-media.md#bangs-studio-media-export-start) | write | Queue MP4/WebM (PCM &lt;=256 MiB, estimated output &lt;=1 GiB); return jobId, not a finished file. |
| [`studio media export status`](../../../reference/studio-media.md#bangs-studio-media-export-status) | read | Read an export job's state, progress, actual output or error without starting another render. |



### studio media frame


| Command | Access | Purpose |
| --- | --- | --- |
| [`studio media frame capture`](../../../reference/studio-media.md#bangs-studio-media-frame-capture) | write | Pause, optionally seek, then save one rendered timeline frame as PNG; existing output is replaced. |



### studio media history


| Command | Access | Purpose |
| --- | --- | --- |
| [`studio media history redo`](../../../reference/studio-media.md#bangs-studio-media-history-redo) | write | Reapply one undone project edit; return whether a history step was applied. |
| [`studio media history undo`](../../../reference/studio-media.md#bangs-studio-media-history-undo) | write | Undo one available project edit; return whether a history step was applied. |



### studio media image


| Command | Access | Purpose |
| --- | --- | --- |
| [`studio media image add`](../../../reference/studio-media.md#bangs-studio-media-image-add) | write | Import an image as a timed clip on a video or elements track. |



### studio media media


| Command | Access | Purpose |
| --- | --- | --- |
| [`studio media media list`](../../../reference/studio-media.md#bangs-studio-media-media-list) | read | List referenced source asset IDs and paths, not timeline clip instances. |
| [`studio media media relink`](../../../reference/studio-media.md#bangs-studio-media-media-relink) | write | Replace one source asset's path and update all clips that reference that asset. |
| [`studio media media validate`](../../../reference/studio-media.md#bangs-studio-media-media-validate) | read | Check source bindings and file availability; read result.ok and result.missing. |



### studio media project


| Command | Access | Purpose |
| --- | --- | --- |
| [`studio media project info`](../../../reference/studio-media.md#bangs-studio-media-project-info) | read | Read project identity, unsaved state, dimensions, duration and media counts. |
| [`studio media project new`](../../../reference/studio-media.md#bangs-studio-media-project-new) | write | Create an empty project; unsaved work is protected unless discard=true. |
| [`studio media project open`](../../../reference/studio-media.md#bangs-studio-media-project-open) | write | Open a .bmedia project and its source references; save or explicitly discard unsaved work first. |
| [`studio media project save`](../../../reference/studio-media.md#bangs-studio-media-project-save) | write | Save an editable .bmedia file with source paths, not embedded media or a rendered video. |
| [`studio media project update`](../../../reference/studio-media.md#bangs-studio-media-project-update) | write | Change canvas, FPS or master gain and pause playback; FPS edits preserve timing in seconds. |
| [`studio media project validate`](../../../reference/studio-media.md#bangs-studio-media-project-validate) | read | Check timeline ranges, overlaps, links and source availability; read result.valid and errors. |



### studio media shape


| Command | Access | Purpose |
| --- | --- | --- |
| [`studio media shape add`](../../../reference/studio-media.md#bangs-studio-media-shape-add) | write | Create a timed rectangle, circle or triangle on an elements track. |



### studio media subtitle


| Command | Access | Purpose |
| --- | --- | --- |
| [`studio media subtitle export`](../../../reference/studio-media.md#bangs-studio-media-subtitle-export) | write | Write marked subtitle cues to an SRT/VTT text file; this does not render or burn in subtitles. |
| [`studio media subtitle import`](../../../reference/studio-media.md#bangs-studio-media-subtitle-import) | write | Import one SRT/VTT path or text body as marked subtitle clips; overlapping cues use separate tracks. |
| [`studio media subtitle list`](../../../reference/studio-media.md#bangs-studio-media-subtitle-list) | read | List marked subtitle cues with IDs and times; exclude ordinary text overlays. |
| [`studio media subtitle shift`](../../../reference/studio-media.md#bangs-studio-media-subtitle-shift) | write | Move marked subtitle cues on all or one track by a signed time offset. |



### studio media text


| Command | Access | Purpose |
| --- | --- | --- |
| [`studio media text add`](../../../reference/studio-media.md#bangs-studio-media-text-add) | write | Create a styled text overlay with its own timeline interval; use subtitle import for SRT/VTT cues. |



### studio media track


| Command | Access | Purpose |
| --- | --- | --- |
| [`studio media track add`](../../../reference/studio-media.md#bangs-studio-media-track-add) | write | Create an empty video, audio or elements track; no media is imported. |
| [`studio media track list`](../../../reference/studio-media.md#bangs-studio-media-track-list) | read | List track IDs, order, kinds, lock/playback states and clip counts. |
| [`studio media track move`](../../../reference/studio-media.md#bangs-studio-media-track-move) | write | Reorder a track within its own kind; clip start times do not move. |
| [`studio media track remove`](../../../reference/studio-media.md#bangs-studio-media-track-remove) | write | Delete a non-primary track and its clips; unlink surviving partners on other tracks. |
| [`studio media track update`](../../../reference/studio-media.md#bangs-studio-media-track-update) | write | Set track name, edit lock, enabled state, mute, gain or same-kind solo state. |



### studio media transition


| Command | Access | Purpose |
| --- | --- | --- |
| [`studio media transition add`](../../../reference/studio-media.md#bangs-studio-media-transition-add) | write | Add fade, slide, wipe or alpha blend between adjacent video/image clips on the same track. |
| [`studio media transition list`](../../../reference/studio-media.md#bangs-studio-media-transition-list) | read | List transition IDs, clip pairs, kinds, timing and stored alpha values. |
| [`studio media transition remove`](../../../reference/studio-media.md#bangs-studio-media-transition-remove) | write | Delete a transition while keeping both participating clips. |
| [`studio media transition update`](../../../reference/studio-media.md#bangs-studio-media-transition-update) | write | Change supplied transition properties only; omitted properties keep their current values. |



### studio media transport


| Command | Access | Purpose |
| --- | --- | --- |
| [`studio media transport info`](../../../reference/studio-media.md#bangs-studio-media-transport-info) | read | Read playhead, playing state, duration, FPS and Undo/Redo availability. |
| [`studio media transport pause`](../../../reference/studio-media.md#bangs-studio-media-transport-pause) | write | Pause at the current position; use transport play to resume. |
| [`studio media transport play`](../../../reference/studio-media.md#bangs-studio-media-transport-play) | write | Start or resume playback; calling again while playing does not pause. |
| [`studio media transport seek`](../../../reference/studio-media.md#bangs-studio-media-transport-seek) | write | Pause and move to a timeline time or frame; provide exactly one of time and frame. |
| [`studio media transport step`](../../../reference/studio-media.md#bangs-studio-media-transport-step) | write | Pause and move by a signed frame count, clamped to the timeline bounds. |



### studio paint ai


| Command | Access | Purpose |
| --- | --- | --- |
| [`studio paint ai apply`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-apply) | write | Apply the active background, face, photo or erase preview as one Undo transaction. Expansion and upscale use separate PNG… |
| [`studio paint ai background mask`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-background-mask) | write | Keep/remove a circular region in the completed portrait matte. Requires background remove analysis first; run background preview… |
| [`studio paint ai background preview`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-background-preview) | write | Refresh the current edited matte/background without re-running the model or losing brush corrections. With no matte, starts… |
| [`studio paint ai background remove`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-background-remove) | write | Start portrait background removal for the active image layer; return a job ID. Poll ai status, then use ai apply to commit.… |
| [`studio paint ai background settings`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-background-settings) | write | Set transparent or solid background without applying pixels. Refresh background preview before apply. |
| [`studio paint ai batch cancel`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-batch-cancel) | write | Cancel remaining exports. Completed output files remain intact. |
| [`studio paint ai batch start`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-batch-start) | write | Sequentially export up to 100 colour/detail photos into a new job subfolder. Never touches open documents or overwrites inputs.… |
| [`studio paint ai batch status`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-batch-status) | read | Read this window-owned export job and result paths. |
| [`studio paint ai blemish accept`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-blemish-accept) | write | Explicitly select candidate IDs for restoration; does not modify the document. |
| [`studio paint ai blemish clear`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-blemish-clear) | write | Clear selected spots and proposed candidates without editing source pixels. |
| [`studio paint ai blemish mark`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-blemish-mark) | write | Mark a manual spot on the selected face. Coordinates/radius are original image pixels. |
| [`studio paint ai blemish preview`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-blemish-preview) | write | Preview local patch healing of selected spots; apply requires mask review. |
| [`studio paint ai blemish propose`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-blemish-propose) | write | Suggest dark local-contrast spots. Does not classify skin conditions or remove anything automatically. |
| [`studio paint ai cancel`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-cancel) | write | Cancel/discard the active background, face, photo or restoration preview and owned model job. Does not edit source pixels,… |
| [`studio paint ai capabilities`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-capabilities) | read | List actual implementations and unavailable advanced features; never installs a model. |
| [`studio paint ai color reference`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-color-reference) | write | Read one workspace reference photo for global colour statistics; no upload. |
| [`studio paint ai darkcircles preview`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-darkcircles-preview) | write | Preview local under-eye tone correction, not face regeneration. |
| [`studio paint ai eyes preview`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-eyes-preview) | write | Preview conservative eye-white colour correction; geometric mask requires review. |
| [`studio paint ai face analyze`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-face-analyze) | write | Analyze faces in the active raster layer with the approved shared Model Hub recipe. Weights install only after explicit… |
| [`studio paint ai face list`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-face-list) | write | Collect the owned face analysis and list face IDs, confidence and boxes. No image or full landmark arrays are returned. |
| [`studio paint ai face mask`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-face-mask) | write | Refine the currently selected face mask. Restoring stays inside its protected facial region. Invalidates preview and mask… |
| [`studio paint ai face select`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-face-select) | write | Select one face from the current analysis. Does not edit the document. |
| [`studio paint ai makeup preview`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-makeup-preview) | write | Preview lip or cheek colour on one analysed face. |
| [`studio paint ai model install`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-model-install) | write; approval | Install only the explicitly selected pinned model through the existing Model Hub after acceptance of its displayed license and… |
| [`studio paint ai panel`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-panel) | write | Show/hide AI retouch controls. Opening does not install models or generate a result; hiding retains the preview but restores… |
| [`studio paint ai photo heal mark`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-photo-heal-mark) | write | Mark dust/small object for local patch restoration, original pixel coordinates. |
| [`studio paint ai photo mask`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-photo-mask) | write | Add/remove a circular mask stroke in original source pixel coordinates. Clear removes only current marks. |
| [`studio paint ai photo preview`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-photo-preview) | write | Preview local photo correction. Hair/clothing use manually painted regions, not automatic segmentation. |
| [`studio paint ai photo region`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-photo-region) | write | Select a semantic region in the current image; not an individual-person selector. |
| [`studio paint ai photo segment`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-photo-segment) | write | Start optional hair/skin/clothing ONNX segmentation. No silent download; review all proposed masks. |
| [`studio paint ai photo select`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-photo-select) | write | Select a local raster operation before painting a manual mask. No extra model required. |
| [`studio paint ai photo status`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-photo-status) | write | Read local retouch preview/mask state. |
| [`studio paint ai photo warp`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-photo-warp) | write | Add bounded local manual displacement. Background in the brushed area may also move; use freeze strokes. |
| [`studio paint ai preset list`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-preset-list) | read | List built-in portable colour/detail presets; face coordinates are intentionally excluded. |
| [`studio paint ai preset load`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-preset-load) | write | Load a built-in name or .bretouch.json; changes preview settings only. |
| [`studio paint ai preset save`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-preset-save) | write | Save current portable colour/detail recipe to .bretouch.json; no overwrite unless explicit. |
| [`studio paint ai preview fit`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-preview-fit) | write | Fit the active main preview to its viewport. Does not resize the document or change history. |
| [`studio paint ai preview pan`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-preview-pan) | write | Pan the current main preview by viewport CSS pixels; constrained to existing editor bounds. Does not move the image layer. |
| [`studio paint ai preview status`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-preview-status) | read | Read display-only main-canvas preview state, feature, mode, split, source/result size and zoom. No inference, polling,… |
| [`studio paint ai preview view`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-preview-view) | write | Display original, mask, result or compare on the MAIN canvas. Open ai panel first. Result/compare require a completed feature… |
| [`studio paint ai preview zoom`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-preview-zoom) | write | Set main preview zoom in percent without altering pixels/history. Works for regular and expanded-output preview viewports. |
| [`studio paint ai reshape preview`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-reshape-preview) | write | Preview bounded facial warp. Does not reconstruct background or handle severe occlusion. |
| [`studio paint ai restore export`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-restore-export) | write | Save reviewed restoration/expanded pixels to a NEW PNG path, never overwrite the input. The open document is unchanged. |
| [`studio paint ai restore mask`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-restore-mask) | write | Paint erase/protection strokes in decoded source pixels; no automatic object selection. |
| [`studio paint ai restore preview`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-restore-preview) | write | Run the optional 512px LaMa mask-completion model. Source pixels outside the erase mask are preserved. Expansion exports a new… |
| [`studio paint ai restore select`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-restore-select) | write | Select erase or expand; does not infer, download or edit the document. |
| [`studio paint ai restore status`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-restore-status) | write | Read owned restore task and preview status. Does not download or start inference. |
| [`studio paint ai skin preview`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-skin-preview) | write | Preview conservative skin smoothing/tone from the unchanged original. Review/exclude hair, masks and beard before applying. |
| [`studio paint ai status`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-status) | write | Read shared model and active-feature status. Photo/restore status may collect a completed owned result into preview memory;… |
| [`studio paint ai teeth preview`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-teeth-preview) | write | Preview teeth colour correction; rejects closed/uncertain mouth. |
| [`studio paint ai type list`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-type-list) | read | List the same supported retouch type IDs and labels shown in the Paint selector. No model requests. |
| [`studio paint ai type select`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-type-select) | write | Select one exact type from ai type list. Invalidates obsolete preview/region state as the UI does; does not render, install, or… |
| [`studio paint ai upscale export`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-upscale-export) | write | Save the completed 2x PNG to a new workspace path; never overwrite. |
| [`studio paint ai upscale preview`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-upscale-preview) | write | Start optional tiled Real-ESRGAN 2x. Input must be 32..1024px each side. Document remains unchanged. |



### studio paint animation


| Command | Access | Purpose |
| --- | --- | --- |
| [`studio paint animation info`](../../../reference/studio-paint.md#bangs-studio-paint-animation-info) | read | Return animation playback state, default duration and ordered frame durations. |
| [`studio paint animation play`](../../../reference/studio-paint.md#bangs-studio-paint-animation-play) | write | Play ordered animation frames using per-frame duration metadata with default fallback. |
| [`studio paint animation set default duration`](../../../reference/studio-paint.md#bangs-studio-paint-animation-set-default-duration) | write | Set fallback frame duration in milliseconds for frames without explicit duration metadata. |
| [`studio paint animation set frame duration`](../../../reference/studio-paint.md#bangs-studio-paint-animation-set-frame-duration) | write | Set per-frame duration metadata used by animation playback. |
| [`studio paint animation stop`](../../../reference/studio-paint.md#bangs-studio-paint-animation-stop) | write | Stop animation playback, optionally making all layers visible. |



### studio paint canvas


| Command | Access | Purpose |
| --- | --- | --- |
| [`studio paint canvas resize`](../../../reference/studio-paint.md#bangs-studio-paint-canvas-resize) | write | Resize the canvas without resampling layers. Width and height are absolute pixels by default, or signed deltas with… |



### studio paint doc


| Command | Access | Purpose |
| --- | --- | --- |
| [`studio paint doc export`](../../../reference/studio-paint.md#bangs-studio-paint-doc-export) | write | Request a browser PNG/JPG/WebP download only; disk save is not confirmed. Prefer doc save path for reliable Bangstick workspace… |
| [`studio paint doc export psd`](../../../reference/studio-paint.md#bangs-studio-paint-doc-export-psd) | write | Write an 8-bit RGB PSD interchange copy. Eligible unchanged imported text, vector masks and Smart Object metadata are retained;… |
| [`studio paint doc export psd source`](../../../reference/studio-paint.md#bangs-studio-paint-doc-export-psd-source) | write | Write the exact retained original PSD/PSB import bytes from a source group, including its original metadata and color precision.… |
| [`studio paint doc import psd`](../../../reference/studio-paint.md#bangs-studio-paint-doc-import-psd) | write | Import a PSD/PSB into a new group in one undo step. Working pixels are RGB8. A bounded original source is retained when it fits;… |
| [`studio paint doc info`](../../../reference/studio-paint.md#bangs-studio-paint-doc-info) | read | Read canvas size, active layer, selectedLayerIds, layer count, selection and compact history state without changing the document. |
| [`studio paint doc new`](../../../reference/studio-paint.md#bangs-studio-paint-doc-new) | write | Create a blank document at exact width and height, optionally transparent; this replaces the current editor document. |
| [`studio paint doc open data url`](../../../reference/studio-paint.md#bangs-studio-paint-doc-open-data-url) | write | Decode a PNG/JPEG/WebP Data URL and insert it as a new raster layer; use doc open path for workspace files. |
| [`studio paint doc open layered path`](../../../reference/studio-paint.md#bangs-studio-paint-doc-open-layered-path) | write | Open a validated editable .bpaint project from a workspace path. Legacy JSON and bounded gzip projects are supported: file size… |
| [`studio paint doc open path`](../../../reference/studio-paint.md#bangs-studio-paint-doc-open-path) | write | Read a PNG/JPG/WebP from a Bangstick workspace path and insert it as a raster layer; host OS paths are rejected. |
| [`studio paint doc psd info`](../../../reference/studio-paint.md#bangs-studio-paint-doc-psd-info) | read | Read PSD/PSB dimensions, source bit depth, color mode, layer count and conversion warnings without editing the document. |
| [`studio paint doc quick load`](../../../reference/studio-paint.md#bangs-studio-paint-doc-quick-load) | write | Restore the validated layered document from browser Quick Save localStorage; this replaces the current editor document. |
| [`studio paint doc quick save`](../../../reference/studio-paint.md#bangs-studio-paint-doc-quick-save) | write | Save the layered document to browser localStorage only, limited to 5 MB; this is not a reusable workspace file. |
| [`studio paint doc save data url`](../../../reference/studio-paint.md#bangs-studio-paint-doc-save-data-url) | read | Return the flattened document as a bounded PNG Data URL without saving a file; fails above the 1 MiB Data URL limit. |
| [`studio paint doc save layered`](../../../reference/studio-paint.md#bangs-studio-paint-doc-save-layered) | write | Download the editable layered Paint project as a .bpaint file; for reliable workspace storage prefer doc save layered path. |
| [`studio paint doc save layered path`](../../../reference/studio-paint.md#bangs-studio-paint-doc-save-layered-path) | write | Write the current editable .bpaint project to a workspace path. Large JSON projects use gzip automatically within the 32 MiB… |
| [`studio paint doc save path`](../../../reference/studio-paint.md#bangs-studio-paint-doc-save-path) | write | Flatten the current document and write PNG/JPG/WebP to an exact Bangstick workspace path; returns the reusable saved path and… |



### studio paint draw


| Command | Access | Purpose |
| --- | --- | --- |
| [`studio paint draw line`](../../../reference/studio-paint.md#bangs-studio-paint-draw-line) | write | Create an exact vector line between two canvas coordinates. |
| [`studio paint draw stroke`](../../../reference/studio-paint.md#bangs-studio-paint-draw-stroke) | write | Paint a raster Pencil or Brush stroke on the active pixel or empty layer using canvas-coordinate points. Honors the current… |



### studio paint effect


| Command | Access | Purpose |
| --- | --- | --- |
| [`studio paint effect apply`](../../../reference/studio-paint.md#bangs-studio-paint-effect-apply) | write | Apply a miniPaint effect directly to the active layer. |
| [`studio paint effect list`](../../../reference/studio-paint.md#bangs-studio-paint-effect-list) | read | List registered miniPaint effects and direct command support. |



### studio paint file


| Command | Access | Purpose |
| --- | --- | --- |
| [`studio paint file open`](../../../reference/studio-paint.md#bangs-studio-paint-file-open) | write | Open a managed PNG/JPG/JPEG/WebP file in Studio Paint mode. |



### studio paint history


| Command | Access | Purpose |
| --- | --- | --- |
| [`studio paint history info`](../../../reference/studio-paint.md#bangs-studio-paint-history-info) | read | Read undo/redo availability and current history position without changing the document. |
| [`studio paint history redo`](../../../reference/studio-paint.md#bangs-studio-paint-history-redo) | write | Redo exactly one editor history step and report whether state changed; do not repeat the write merely to verify it. |
| [`studio paint history undo`](../../../reference/studio-paint.md#bangs-studio-paint-history-undo) | write | Undo exactly one editor history step and report whether state changed; do not repeat the write merely to verify it. |



### studio paint image


| Command | Access | Purpose |
| --- | --- | --- |
| [`studio paint image adjust`](../../../reference/studio-paint.md#bangs-studio-paint-image-adjust) | write | Apply brightness, contrast, saturation, hue, luminance and RGB corrections to a raster layer in one undoable operation. |
| [`studio paint image crop`](../../../reference/studio-paint.md#bangs-studio-paint-image-crop) | write | Crop or expand the canvas. delete_cropped_pixels cuts raster pixels including rotated images; text/vector/retained sources stay… |
| [`studio paint image flip horizontal`](../../../reference/studio-paint.md#bangs-studio-paint-image-flip-horizontal) | write | Flip a raster layer horizontally; optional ID selects the layer, otherwise the active layer is used. |
| [`studio paint image flip vertical`](../../../reference/studio-paint.md#bangs-studio-paint-image-flip-vertical) | write | Flip a raster layer vertically; optional ID selects the layer, otherwise the active layer is used. |
| [`studio paint image resize`](../../../reference/studio-paint.md#bangs-studio-paint-image-resize) | write | Resize layers/canvas with the miniPaint resize engine; choose scope/mode explicitly when the default is not intended. |
| [`studio paint image rotate`](../../../reference/studio-paint.md#bangs-studio-paint-image-rotate) | write | Rotate the selected raster layer by an exact angle and optionally expand the canvas. |
| [`studio paint image set opacity`](../../../reference/studio-paint.md#bangs-studio-paint-image-set-opacity) | write | Set opacity for a raster layer; optional ID selects the layer, otherwise the active layer is used. |
| [`studio paint image translate`](../../../reference/studio-paint.md#bangs-studio-paint-image-translate) | write | Set exact canvas X/Y position for a raster layer; optional ID selects the layer, otherwise the active layer is used. |
| [`studio paint image trim`](../../../reference/studio-paint.md#bangs-studio-paint-image-trim) | write | Trim transparent or optional white borders from the selected raster layer or document using the requested trim scope. |



### studio paint layer


| Command | Access | Purpose |
| --- | --- | --- |
| [`studio paint layer advanced transform`](../../../reference/studio-paint-layer.md#bangs-studio-paint-layer-advanced-transform) | write | Transform selected sibling layers/groups while retaining a self-contained editable layered source and control points. Selecting… |
| [`studio paint layer clear`](../../../reference/studio-paint-layer.md#bangs-studio-paint-layer-clear) | write | Clear the specified or active layer as an undoable edit. Pixel/full, transparency and applicable position locks are respected. |
| [`studio paint layer create`](../../../reference/studio-paint-layer.md#bangs-studio-paint-layer-create) | write | Create a blank layer, optionally name it, and return the resulting editor state. |
| [`studio paint layer delete`](../../../reference/studio-paint-layer.md#bangs-studio-paint-layer-delete) | write | Delete the specified layer, or the active layer when ID is omitted, as one undoable edit. |
| [`studio paint layer duplicate`](../../../reference/studio-paint-layer.md#bangs-studio-paint-layer-duplicate) | write | Duplicate the specified layer, or the active layer when ID is omitted, optionally assigning a new name. |
| [`studio paint layer flatten`](../../../reference/studio-paint-layer.md#bangs-studio-paint-layer-flatten) | write | Flatten visible document layers into raster output as one destructive, undoable document edit. |
| [`studio paint layer flip`](../../../reference/studio-paint-layer.md#bangs-studio-paint-layer-flip) | write | Flip selected layers/groups, or the specified layer, horizontally and/or vertically. Original pixels and masks remain editable;… |
| [`studio paint layer free transform`](../../../reference/studio-paint-layer.md#bangs-studio-paint-layer-free-transform) | write | Apply the same session as Ctrl+T to the current pixel selection or selected layers. Geometry is in canvas pixels; rotation in… |
| [`studio paint layer group create`](../../../reference/studio-paint-layer.md#bangs-studio-paint-layer-group-create) | write | Group selected sibling layers, preserving their order. Nested groups are supported; returns the new group ID. |
| [`studio paint layer group move`](../../../reference/studio-paint-layer.md#bangs-studio-paint-layer-group-move) | write | Move selected layer/group roots under a destination group, or to the document root when group_id is omitted. Cycles and locked… |
| [`studio paint layer group ungroup`](../../../reference/studio-paint-layer.md#bangs-studio-paint-layer-group-ungroup) | write | Remove selected group wrappers while preserving children and their visual stack order. Rejects group opacity, active masks,… |
| [`studio paint layer list`](../../../reference/studio-paint-layer.md#bangs-studio-paint-layer-list) | read | List layer IDs, order, names, types, visibility, opacity, blend mode, clipping, four lock flags, selected and active states;… |
| [`studio paint layer mask apply`](../../../reference/studio-paint-layer.md#bangs-studio-paint-layer-mask-apply) | write | Permanently rasterize a non-group layer with its mask; Undo restores editable original content and mask. Rasterize a group… |
| [`studio paint layer mask create`](../../../reference/studio-paint-layer.md#bangs-studio-paint-layer-mask-create) | write | Add a non-destructive alpha mask from the current selection or reveal/hide all. Selects the mask for editing; does not alter… |
| [`studio paint layer mask delete`](../../../reference/studio-paint-layer.md#bangs-studio-paint-layer-mask-delete) | write | Remove only the mask and reveal the original layer. Undo restores the mask. |
| [`studio paint layer mask edit`](../../../reference/studio-paint-layer.md#bangs-studio-paint-layer-mask-edit) | write | Select an existing mask for brush editing, or return to pixel editing with enabled=false. Does not create a document edit. |
| [`studio paint layer mask info`](../../../reference/studio-paint-layer.md#bangs-studio-paint-layer-mask-info) | read | Read mask dimensions, enabled/link state, density, feather and current edit target without changing the document. |
| [`studio paint layer mask invert`](../../../reference/studio-paint-layer.md#bangs-studio-paint-layer-mask-invert) | write | Invert the stored mask alpha; source image pixels remain unchanged. |
| [`studio paint layer mask set`](../../../reference/studio-paint-layer.md#bangs-studio-paint-layer-mask-set) | write | Set enabled, linked, density or feather without modifying source pixels. Unlink/link preserves current mask position. |
| [`studio paint layer mask to selection`](../../../reference/studio-paint-layer.md#bangs-studio-paint-layer-mask-to-selection) | write | Load the mask as a document-space alpha selection including partial transparency. |
| [`studio paint layer merge down`](../../../reference/studio-paint-layer.md#bangs-studio-paint-layer-merge-down) | write | Merge the specified or active layer into the layer directly below it as one undoable edit. |
| [`studio paint layer move down`](../../../reference/studio-paint-layer.md#bangs-studio-paint-layer-move-down) | write | Move the specified layer, or the active layer when ID is omitted, one step downward in layer order. |
| [`studio paint layer move up`](../../../reference/studio-paint-layer.md#bangs-studio-paint-layer-move-up) | write | Move the specified layer, or the active layer when ID is omitted, one step upward in layer order. |
| [`studio paint layer rasterize`](../../../reference/studio-paint-layer.md#bangs-studio-paint-layer-rasterize) | write | Convert the specified or active unlocked pixel-content layer to a raster image. Pixel/full locks reject the edit;… |
| [`studio paint layer rename`](../../../reference/studio-paint-layer.md#bangs-studio-paint-layer-rename) | write | Rename the specified layer, or the active layer when ID is omitted, without changing its image content. |
| [`studio paint layer select`](../../../reference/studio-paint-layer.md#bangs-studio-paint-layer-select) | write | Select the exact layer ID. add toggles membership like Ctrl-click; range selects from the selection anchor like Shift-click;… |
| [`studio paint layer set clipping`](../../../reference/studio-paint-layer.md#bangs-studio-paint-layer-set-clipping) | write | Enable or disable clipping on the specified or active layer without replacing its blend mode. Legacy source-atop clipping is… |
| [`studio paint layer set composition`](../../../reference/studio-paint-layer.md#bangs-studio-paint-layer-set-composition) | write | Set the compositing/blend mode on the specified layer, or the active layer when ID is omitted. |
| [`studio paint layer set lock`](../../../reference/studio-paint-layer.md#bangs-studio-paint-layer-set-lock) | write | Set any of all, position, pixels and transparency locks on the specified or active layer. At least one boolean flag is required;… |
| [`studio paint layer set opacity`](../../../reference/studio-paint-layer.md#bangs-studio-paint-layer-set-opacity) | write | Set opacity on the specified layer, or the active layer when ID is omitted. |
| [`studio paint layer set position`](../../../reference/studio-paint-layer.md#bangs-studio-paint-layer-set-position) | write | Set exact canvas X/Y position on the specified layer, or the active layer when ID is omitted. |
| [`studio paint layer set rotation`](../../../reference/studio-paint-layer.md#bangs-studio-paint-layer-set-rotation) | write | Set rotation angle on the specified layer, or the active layer when ID is omitted. |
| [`studio paint layer set size`](../../../reference/studio-paint-layer.md#bangs-studio-paint-layer-set-size) | write | Set exact width and height on the specified layer, or the active layer when ID is omitted. |
| [`studio paint layer set visibility`](../../../reference/studio-paint-layer.md#bangs-studio-paint-layer-set-visibility) | write | Set visibility on the specified layer, or the active layer when ID is omitted. |
| [`studio paint layer transform detach`](../../../reference/studio-paint-layer.md#bangs-studio-paint-layer-transform-detach) | write | Remove the editable source and keep the current pixels, position, mask and layer style. Undo restores the editable source. |
| [`studio paint layer transform info`](../../../reference/studio-paint-layer.md#bangs-studio-paint-layer-transform-info) | read | Read retained-source dimensions, mode, control points and result bounds without changing the document. |
| [`studio paint layer transform source get`](../../../reference/studio-paint-layer.md#bangs-studio-paint-layer-transform-source-get) | read | Return a self-contained copy of the retained layered source document. Layer edits on the returned object do not modify the editor. |
| [`studio paint layer transform source set`](../../../reference/studio-paint-layer.md#bangs-studio-paint-layer-transform-source-set) | write | Validate a layered source document, regenerate from the saved control points, and update the same result layer in one undoable… |



### studio paint new


| Command | Access | Purpose |
| --- | --- | --- |
| [`studio paint new`](../../../reference/studio-paint.md#bangs-studio-paint-new) | write | Open a new blank Paint image document inside Studio. |



### studio paint ops


| Command | Access | Purpose |
| --- | --- | --- |
| [`studio paint ops apply`](../../../reference/studio-paint.md#bangs-studio-paint-ops-apply) | write | Execute 1..64 related undoable Paint editor operations in one call and collapse them into one history entry; on failure… |



### studio paint palette


| Command | Access | Purpose |
| --- | --- | --- |
| [`studio paint palette analyze`](../../../reference/studio-paint.md#bangs-studio-paint-palette-analyze) | read | Count dominant RGB colors on a raster layer while reporting transparency and unique color count. |
| [`studio paint palette apply`](../../../reference/studio-paint.md#bangs-studio-paint-palette-apply) | write | Map every nontransparent raster pixel to the nearest supplied palette color. |
| [`studio paint palette quantize`](../../../reference/studio-paint.md#bangs-studio-paint-palette-quantize) | write | Reduce a raster layer to a bounded median-cut palette while preserving pixel alpha. |



### studio paint pixel


| Command | Access | Purpose |
| --- | --- | --- |
| [`studio paint pixel get`](../../../reference/studio-paint.md#bangs-studio-paint-pixel-get) | read | Read one RGBA pixel from a raster layer using document canvas coordinates. |
| [`studio paint pixel patch`](../../../reference/studio-paint.md#bangs-studio-paint-pixel-patch) | write | Apply a bounded sparse RGBA pixel patch to a raster layer. Pixel items are &#91;dx,dy,r,g,b,a&#93; relative to x/y. |
| [`studio paint pixel set`](../../../reference/studio-paint.md#bangs-studio-paint-pixel-set) | write | Set one raster pixel using document canvas coordinates. |



### studio paint save


| Command | Access | Purpose |
| --- | --- | --- |
| [`studio paint save`](../../../reference/studio-paint.md#bangs-studio-paint-save) | write | Save the active editable Paint project as .bpaint. If the current document is an image, create/adopt the same-basename .bpaint… |
| [`studio paint save as`](../../../reference/studio-paint.md#bangs-studio-paint-save-as) | write | Save/update the editable .bpaint project, then create an additional PNG/JPG/JPEG/WebP output file without changing the active… |



### studio paint selection


| Command | Access | Purpose |
| --- | --- | --- |
| [`studio paint selection adjust`](../../../reference/studio-paint.md#bangs-studio-paint-selection-adjust) | write | Apply the same settings as the selection preview in one undo step. Output selection preserves the document save state;… |
| [`studio paint selection clear`](../../../reference/studio-paint.md#bangs-studio-paint-selection-clear) | write | Clear the current selection state without deleting selected pixels. |
| [`studio paint selection copy data url`](../../../reference/studio-paint.md#bangs-studio-paint-selection-copy-data-url) | read | Return the selected raster content as a PNG Data URL without using OS clipboard. |
| [`studio paint selection cut data url`](../../../reference/studio-paint.md#bangs-studio-paint-selection-cut-data-url) | write | Return selected raster pixels as PNG Data URL, clear them from the layer, and clear the selection. |
| [`studio paint selection delete`](../../../reference/studio-paint.md#bangs-studio-paint-selection-delete) | write | Clear the selected rectangle from a raster layer and clear the selection. |
| [`studio paint selection info`](../../../reference/studio-paint.md#bangs-studio-paint-selection-info) | read | Read the current rectangular selection. |
| [`studio paint selection paste data url`](../../../reference/studio-paint.md#bangs-studio-paint-selection-paste-data-url) | write | Insert PNG/JPEG/WebP Data URL as a raster layer, optionally at canvas coordinates. |
| [`studio paint selection refine`](../../../reference/studio-paint.md#bangs-studio-paint-selection-refine) | write | Refine the current selection with feather, expand, contract, border or smooth. Radius is 0..250 document pixels; preserves… |
| [`studio paint selection select all`](../../../reference/studio-paint.md#bangs-studio-paint-selection-select-all) | write | Select the entire canvas. |
| [`studio paint selection set rect`](../../../reference/studio-paint.md#bangs-studio-paint-selection-set-rect) | write | Set a canvas-coordinate selection rectangle while preserving the current editing tool. |
| [`studio paint selection to layer`](../../../reference/studio-paint.md#bangs-studio-paint-selection-to-layer) | write | Create a new raster layer from the selected rectangle and clear the selection. |



### studio paint shape


| Command | Access | Purpose |
| --- | --- | --- |
| [`studio paint shape create`](../../../reference/studio-paint.md#bangs-studio-paint-shape-create) | write | Create a supported miniPaint vector shape by canvas bounds and optional existing shape parameters. |
| [`studio paint shape list`](../../../reference/studio-paint.md#bangs-studio-paint-shape-list) | read | List miniPaint shape tools and whether direct command creation is supported. |



### studio paint sprite


| Command | Access | Purpose |
| --- | --- | --- |
| [`studio paint sprite analyze`](../../../reference/studio-paint-sprite.md#bangs-studio-paint-sprite-analyze) | read | Analyze a raster layer or workspace image for alpha bounds, grid candidates, and explicit grid occupancy. |
| [`studio paint sprite analyze regions`](../../../reference/studio-paint-sprite.md#bangs-studio-paint-sprite-analyze-regions) | read | Detect persistent sprite-grid column regions plus residual occupied components from a workspace image or active raster layer.… |
| [`studio paint sprite animation clear`](../../../reference/studio-paint-sprite.md#bangs-studio-paint-sprite-animation-clear) | write | Clear animation grouping metadata from selected frames. |
| [`studio paint sprite animation list`](../../../reference/studio-paint-sprite.md#bangs-studio-paint-sprite-animation-list) | read | List animation groups stored in sprite frame metadata. |
| [`studio paint sprite animation tag`](../../../reference/studio-paint-sprite.md#bangs-studio-paint-sprite-animation-tag) | write | Assign an animation name, order, loop flag, optional duration, and pivot to selected frames. |
| [`studio paint sprite batch quantize`](../../../reference/studio-paint-sprite.md#bangs-studio-paint-sprite-batch-quantize) | write | Reduce selected raster frames to a shared or per-frame palette in one undoable action. |
| [`studio paint sprite batch resize`](../../../reference/studio-paint-sprite.md#bangs-studio-paint-sprite-batch-resize) | write | Resize selected raster sprite frames together using nearest or smooth filtering. |
| [`studio paint sprite batch trim`](../../../reference/studio-paint-sprite.md#bangs-studio-paint-sprite-batch-trim) | write | Crop transparent borders from selected raster sprite frames as one undoable action. |
| [`studio paint sprite export frames`](../../../reference/studio-paint-sprite.md#bangs-studio-paint-sprite-export-frames) | write | Write selected sprite frames as PNG files to a Bangstick workspace path, optionally creating animation folders, and return… |
| [`studio paint sprite export manifest`](../../../reference/studio-paint-sprite.md#bangs-studio-paint-sprite-export-manifest) | write | Write the current sprite manifest JSON to an exact Bangstick workspace path and return the saved file information. |
| [`studio paint sprite frame list`](../../../reference/studio-paint-sprite.md#bangs-studio-paint-sprite-frame-list) | read | List sprite frame layers in frame order. |
| [`studio paint sprite manifest`](../../../reference/studio-paint-sprite.md#bangs-studio-paint-sprite-manifest) | read | Return sprite frame and animation metadata including file names, source rects, pivots, and durations. |
| [`studio paint sprite normalize frames`](../../../reference/studio-paint-sprite.md#bangs-studio-paint-sprite-normalize-frames) | write | Align raster frame visible bounds to a shared bottom-center anchor and optionally resize the canvas. |
| [`studio paint sprite sheet data url`](../../../reference/studio-paint-sprite.md#bangs-studio-paint-sprite-sheet-data-url) | read | Pack sprite frames into a PNG sprite sheet and return a bounded Data URL. |
| [`studio paint sprite sheet export`](../../../reference/studio-paint-sprite.md#bangs-studio-paint-sprite-sheet-export) | write | Pack sprite frames into a PNG sprite sheet and request a browser download; use workspace export commands when a confirmed… |
| [`studio paint sprite slice grid`](../../../reference/studio-paint-sprite.md#bangs-studio-paint-sprite-slice-grid) | write | Slice the selected unscaled raster sprite sheet into frame layers. |
| [`studio paint sprite validate`](../../../reference/studio-paint-sprite.md#bangs-studio-paint-sprite-validate) | read | Validate sprite frame indices, animation indices, raster types, dimensions, pivots, durations, loop consistency, and frame-size… |
| [`studio paint sprite validate export`](../../../reference/studio-paint-sprite.md#bangs-studio-paint-sprite-validate-export) | read | Validate manifest frame paths and exported PNG dimensions; optionally compare every exported frame pixel-for-pixel with… |



### studio paint state


| Command | Access | Purpose |
| --- | --- | --- |
| [`studio paint state`](../../../reference/studio-paint.md#bangs-studio-paint-state) | read | Return one compact LLM-oriented snapshot of document, active layer, selection, tool, history and sprite summary; prefer this… |



### studio paint text


| Command | Access | Purpose |
| --- | --- | --- |
| [`studio paint text create`](../../../reference/studio-paint.md#bangs-studio-paint-text-create) | write | Create a vector text layer directly from text and style data. |
| [`studio paint text update`](../../../reference/studio-paint.md#bangs-studio-paint-text-update) | write | Replace text/style and optionally change geometry on an existing text layer. |



### studio paint tool


| Command | Access | Purpose |
| --- | --- | --- |
| [`studio paint tool activate`](../../../reference/studio-paint.md#bangs-studio-paint-tool-activate) | write | Activate one tool by exact name; use tool list to discover valid names. |
| [`studio paint tool get options`](../../../reference/studio-paint.md#bangs-studio-paint-tool-get-options) | read | Read the active tool and its current options without changing editor state. |
| [`studio paint tool list`](../../../reference/studio-paint.md#bangs-studio-paint-tool-list) | read | List available miniPaint tools and their command-facing names; use before activating an unfamiliar tool. |
| [`studio paint tool set options`](../../../reference/studio-paint.md#bangs-studio-paint-tool-set-options) | write | Set active tool options plus optional global color/opacity in one command; use tool get options to read current values. |



### studio paint view


| Command | Access | Purpose |
| --- | --- | --- |
| [`studio paint view grid set`](../../../reference/studio-paint.md#bangs-studio-paint-view-grid-set) | write | Show or hide the editor grid; this changes only view state, not document pixels. |
| [`studio paint view guide insert`](../../../reference/studio-paint.md#bangs-studio-paint-view-guide-insert) | write | Insert a horizontal or vertical guide at an exact canvas position; this changes view/editor state only. |
| [`studio paint view guide remove all`](../../../reference/studio-paint.md#bangs-studio-paint-view-guide-remove-all) | write | Remove all editor guides without changing document pixels. |
| [`studio paint view guide update`](../../../reference/studio-paint.md#bangs-studio-paint-view-guide-update) | write | Move an existing guide by index to an exact canvas position. |
| [`studio paint view zoom fit`](../../../reference/studio-paint.md#bangs-studio-paint-view-zoom-fit) | write | Fit the canvas into the editor viewport without changing document content. |
| [`studio paint view zoom in`](../../../reference/studio-paint.md#bangs-studio-paint-view-zoom-in) | write | Increase editor viewport zoom without changing document pixels or layer data. |
| [`studio paint view zoom original`](../../../reference/studio-paint.md#bangs-studio-paint-view-zoom-original) | write | Set editor viewport to original 100% zoom without changing document content. |
| [`studio paint view zoom out`](../../../reference/studio-paint.md#bangs-studio-paint-view-zoom-out) | write | Decrease editor viewport zoom without changing document pixels or layer data. |



### studio pdf info


| Command | Access | Purpose |
| --- | --- | --- |
| [`studio pdf info`](../../../reference/studio-pdf.md#bangs-studio-pdf-info) | read | Read the active Studio PDF name, page count, current visible page and byte size. |



### studio pdf page


| Command | Access | Purpose |
| --- | --- | --- |
| [`studio pdf page text`](../../../reference/studio-pdf.md#bangs-studio-pdf-page-text) | read | Extract normalized text from one PDF page. If page is omitted, use the currently visible page. |



### studio pdf search


| Command | Access | Purpose |
| --- | --- | --- |
| [`studio pdf search`](../../../reference/studio-pdf.md#bangs-studio-pdf-search) | read | Search normalized PDF text across pages and return bounded page/snippet matches. |



### studio spreadsheet batch


| Command | Access | Purpose |
| --- | --- | --- |
| [`studio spreadsheet batch lifecycle`](../../../reference/studio-spreadsheet.md#bangs-studio-spreadsheet-batch-lifecycle) | write | Internal Bangs batch checkpoint callback for Spreadsheet document mutations; do not call directly. |



### studio spreadsheet cell


| Command | Access | Purpose |
| --- | --- | --- |
| [`studio spreadsheet cell info`](../../../reference/studio-spreadsheet.md#bangs-studio-spreadsheet-cell-info) | read | Inspect one A1 cell and return original input, calculated/display value, formula, style, note, merge range and value type. |



### studio spreadsheet column


| Command | Access | Purpose |
| --- | --- | --- |
| [`studio spreadsheet column insert`](../../../reference/studio-spreadsheet.md#bangs-studio-spreadsheet-column-insert) | write | Insert one column before the letter such as C in the named or active sheet; do not replay to verify. |
| [`studio spreadsheet column remove`](../../../reference/studio-spreadsheet.md#bangs-studio-spreadsheet-column-remove) | write | Delete the lettered column such as C in the named or active sheet, including its cell contents. |



### studio spreadsheet doc


| Command | Access | Purpose |
| --- | --- | --- |
| [`studio spreadsheet doc info`](../../../reference/studio-spreadsheet.md#bangs-studio-spreadsheet-doc-info) | read | Read workbook title, canonical managed path, active sheet, selection, revision and unsaved-change state. |



### studio spreadsheet export


| Command | Access | Purpose |
| --- | --- | --- |
| [`studio spreadsheet export csv`](../../../reference/studio-spreadsheet.md#bangs-studio-spreadsheet-export-csv) | write | Export the active sheet to a new .csv file without changing the active document path; return its canonical path. |
| [`studio spreadsheet export xlsx`](../../../reference/studio-spreadsheet.md#bangs-studio-spreadsheet-export-xlsx) | write | Export the workbook to a new .xlsx file without changing the active document path; return its canonical path. |



### studio spreadsheet file


| Command | Access | Purpose |
| --- | --- | --- |
| [`studio spreadsheet file open`](../../../reference/studio-spreadsheet.md#bangs-studio-spreadsheet-file-open) | write | Open a managed .bsheet, .gridline, .xlsx, .xlsm, .csv or .tsv file in Studio Spreadsheet mode. XLSM imports saved cell results… |



### studio spreadsheet find


| Command | Access | Purpose |
| --- | --- | --- |
| [`studio spreadsheet find`](../../../reference/studio-spreadsheet.md#bangs-studio-spreadsheet-find) | read | Search original input, displayed values and notes in the active or named sheet; return bounded previews for up to 500 matches… |



### studio spreadsheet format


| Command | Access | Purpose |
| --- | --- | --- |
| [`studio spreadsheet format`](../../../reference/studio-spreadsheet.md#bangs-studio-spreadsheet-format) | write | Apply a style object to an A1 range: bold, italic, underline, fontSize, color, fill, align or format. |



### studio spreadsheet formula


| Command | Access | Purpose |
| --- | --- | --- |
| [`studio spreadsheet formula`](../../../reference/studio-spreadsheet.md#bangs-studio-spreadsheet-formula) | write | Set a formula beginning with = in one A1 cell, recalculate and return its calculated value. |



### studio spreadsheet get


| Command | Access | Purpose |
| --- | --- | --- |
| [`studio spreadsheet get`](../../../reference/studio-spreadsheet.md#bangs-studio-spreadsheet-get) | read | Read calculated values and formulas, maximum 10000 cells. |



### studio spreadsheet merge


| Command | Access | Purpose |
| --- | --- | --- |
| [`studio spreadsheet merge`](../../../reference/studio-spreadsheet.md#bangs-studio-spreadsheet-merge) | write | Merge an A1 cell range; reject protected sheets and overlaps with an existing merged range. |



### studio spreadsheet new


| Command | Access | Purpose |
| --- | --- | --- |
| [`studio spreadsheet new`](../../../reference/studio-spreadsheet.md#bangs-studio-spreadsheet-new) | write | Open a new blank Spreadsheet document inside Studio. |



### studio spreadsheet range


| Command | Access | Purpose |
| --- | --- | --- |
| [`studio spreadsheet range clear`](../../../reference/studio-spreadsheet.md#bangs-studio-spreadsheet-range-clear) | write | Clear cell values and formulas in an A1 range, up to 200000 cells; reject protected sheets. |
| [`studio spreadsheet range set`](../../../reference/studio-spreadsheet.md#bangs-studio-spreadsheet-range-set) | write | Set an exact-sized range from a TSV workspace path or a JSON 2D data array. Maximum 200000 cells. |



### studio spreadsheet recalc


| Command | Access | Purpose |
| --- | --- | --- |
| [`studio spreadsheet recalc`](../../../reference/studio-spreadsheet.md#bangs-studio-spreadsheet-recalc) | write | Invalidate formula caches, recalculate workbook cells and request a redraw; return workbook state. |



### studio spreadsheet redo


| Command | Access | Purpose |
| --- | --- | --- |
| [`studio spreadsheet redo`](../../../reference/studio-spreadsheet.md#bangs-studio-spreadsheet-redo) | write | Redo one undone workbook history step and report whether it changed; each call advances history once. |



### studio spreadsheet row


| Command | Access | Purpose |
| --- | --- | --- |
| [`studio spreadsheet row insert`](../../../reference/studio-spreadsheet.md#bangs-studio-spreadsheet-row-insert) | write | Insert one row before the 1-based index in the named or active sheet; do not replay to verify. |
| [`studio spreadsheet row remove`](../../../reference/studio-spreadsheet.md#bangs-studio-spreadsheet-row-remove) | write | Delete one row at the 1-based index in the named or active sheet, including its cell contents. |



### studio spreadsheet save


| Command | Access | Purpose |
| --- | --- | --- |
| [`studio spreadsheet save`](../../../reference/studio-spreadsheet.md#bangs-studio-spreadsheet-save) | write | Save the active native Studio spreadsheet document through Studio's managed document lifecycle. |
| [`studio spreadsheet save as`](../../../reference/studio-spreadsheet.md#bangs-studio-spreadsheet-save-as) | write | Save the active Studio spreadsheet workbook as a new native .bsheet document and make that new file the active managed document. |



### studio spreadsheet set


| Command | Access | Purpose |
| --- | --- | --- |
| [`studio spreadsheet set`](../../../reference/studio-spreadsheet.md#bangs-studio-spreadsheet-set) | write | Set one A1 cell to text, a finite number or a boolean and return its calculated value; use --json to preserve the value type. |



### studio spreadsheet sheet


| Command | Access | Purpose |
| --- | --- | --- |
| [`studio spreadsheet sheet add`](../../../reference/studio-spreadsheet.md#bangs-studio-spreadsheet-sheet-add) | write | Add a sheet with a unique name, up to 256 sheets; return the current workbook state. |
| [`studio spreadsheet sheet list`](../../../reference/studio-spreadsheet.md#bangs-studio-spreadsheet-sheet-list) | read | List sheet IDs and names, identifying the active sheet and protected sheets. |
| [`studio spreadsheet sheet remove`](../../../reference/studio-spreadsheet.md#bangs-studio-spreadsheet-sheet-remove) | write | Delete the named sheet and its contents; reject protected sheets and removal of the last sheet. |
| [`studio spreadsheet sheet rename`](../../../reference/studio-spreadsheet.md#bangs-studio-spreadsheet-sheet-rename) | write | Rename the sheet named from to the name to; reject protected sheets and invalid names. |
| [`studio spreadsheet sheet select`](../../../reference/studio-spreadsheet.md#bangs-studio-spreadsheet-sheet-select) | write | Make an existing sheet active by its exact name; does not change cell values. |
| [`studio spreadsheet sheet stats`](../../../reference/studio-spreadsheet.md#bangs-studio-spreadsheet-sheet-stats) | read | Read compact statistics for the active or named sheet: used range, stored/value/formula/style/note cells, merges, rules, charts,… |



### studio spreadsheet undo


| Command | Access | Purpose |
| --- | --- | --- |
| [`studio spreadsheet undo`](../../../reference/studio-spreadsheet.md#bangs-studio-spreadsheet-undo) | write | Undo one workbook history step and report whether it changed; each call advances history once. |



### studio spreadsheet unmerge


| Command | Access | Purpose |
| --- | --- | --- |
| [`studio spreadsheet unmerge`](../../../reference/studio-spreadsheet.md#bangs-studio-spreadsheet-unmerge) | write | Remove merged regions overlapping the specified A1 range; reject protected sheets. |



### studio spreadsheet used


| Command | Access | Purpose |
| --- | --- | --- |
| [`studio spreadsheet used range`](../../../reference/studio-spreadsheet.md#bangs-studio-spreadsheet-used-range) | read | Read the active or named sheet's rectangular used range and basic stored/value/style cell counts without reading the whole range. |
