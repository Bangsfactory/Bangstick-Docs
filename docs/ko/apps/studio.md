# Studio

바탕화면에서 파일을 열거나 Studio에서 편집기를 고르세요. 탭의 파일명과 문서 종류를 먼저 확인하세요. 텍스트·코드·문서·DOCX·스프레드시트·PDF·그림·미디어 작업을 지원합니다.

> 열려 있는 스프레드시트와 시트 이름, 데이터가 있는 범위를 수정 전에 알려 줘.

## 앱 찾기

작업 공간 · `studio` · `0.9.14`

설치된 앱과 현재 지원하는 명령을 확인하세요.

```bash
bangs studio --help
bangs open 'studio'
```

텍스트·코드·서식 문서는 사본으로 열어 두세요. 편집기의 열기에서 파일을 선택한 뒤 탭 이름을 확인하세요. 취소한 뒤에는 기존 문서와 미저장 내용이 유지됐는지 확인하세요. DOCX 명령은 DOCX 탭에서 사용하세요.



## 작업 따라 하기

[0.5초 먼저 뜨는 자막 맞추기](../guides/subtitles.md) · [세로 영상을 1080 × 1920으로 내보내기](../guides/export.md) · [이미지 크기를 바꾸고 PNG 사본 저장하기](../guides/paint.md) · [PDF에서 조항과 근거 페이지 찾기](../guides/pdf.md) · [서식을 유지하면서 DOCX 내용 읽기](../guides/docx.md) · [스프레드시트 합계 검증과 CSV 내보내기](../guides/spreadsheet.md)

## 관련 공통 명령

[`bangs open`](../shell/open.md) · [`bangs inspect`](../shell/inspect.md)

## 명령어 상세 · 290



### studio diagnostics


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`studio diagnostics`](../../../reference/studio-diagnostics.md#bangs-studio-diagnostics) | 읽기 | Read bounded per-tab mode, open/cancel/rollback and reload events. No filenames, paths or document content. Use after unexpected… |



### studio docx info


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`studio docx info`](../../../reference/studio-docx.md#bangs-studio-docx-info) | 읽기 | Read active DOCX name, dirty state, character count and a short text preview. |



### studio docx replace


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`studio docx replace text`](../../../reference/studio-docx.md#bangs-studio-docx-replace-text) | 변경 | Replace the active DOCX body with plain-text paragraphs while keeping the DOCX editor active. |



### studio docx text


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`studio docx text`](../../../reference/studio-docx.md#bangs-studio-docx-text) | 읽기 | Read the active DOCX document as normalized plain text for inspection and reasoning. |



### studio media atlas


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`studio media atlas cancel`](../../../reference/studio-media.md#bangs-studio-media-atlas-cancel) | 변경 | Request atlas cancellation before file commit; keep project and source media unchanged. |
| [`studio media atlas create`](../../../reference/studio-media.md#bangs-studio-media-atlas-create) | 변경 | Queue source/timeline thumbnails + JSON (64 MiB staged output max); return jobId. Playback stays unchanged. |
| [`studio media atlas status`](../../../reference/studio-media.md#bangs-studio-media-atlas-status) | 읽기 | Read one atlas job's progress, saved image pages, manifest path or error. |



### studio media audio


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`studio media audio add`](../../../reference/studio-media.md#bangs-studio-media-audio-add) | 변경 | Add audio on a separate lane from linked original sound; an explicit track overrides automatic placement. |
| [`studio media audio analyze`](../../../reference/studio-media.md#bangs-studio-media-audio-analyze) | 읽기 | Measure the full source referenced by an audio clip, not only its trimmed timeline range. |
| [`studio media audio automation apply`](../../../reference/studio-media.md#bangs-studio-media-audio-automation-apply) | 변경 | Bake a source-time volume curve into a WAV revision; use set to keep the curve editable. |
| [`studio media audio automation clear`](../../../reference/studio-media.md#bangs-studio-media-audio-automation-clear) | 변경 | Remove a stored volume curve and restore its recorded original source binding. |
| [`studio media audio automation info`](../../../reference/studio-media.md#bangs-studio-media-audio-automation-info) | 읽기 | Read an audio clip's editable volume curve, original source and generated preview path. |
| [`studio media audio automation set`](../../../reference/studio-media.md#bangs-studio-media-audio-automation-set) | 변경 | Store an editable source-time volume curve and regenerate that clip's preview WAV. |
| [`studio media audio crossfade`](../../../reference/studio-media.md#bangs-studio-media-audio-crossfade) | 변경 | Overlap two audio clips with fade-out/fade-in; move the incoming clip to another track if needed. |
| [`studio media audio export`](../../../reference/studio-media.md#bangs-studio-media-audio-export) | 변경 | Mix active timeline audio into a 16-bit PCM WAV; no video is written. |
| [`studio media audio process`](../../../reference/studio-media.md#bangs-studio-media-audio-process) | 변경 | Write a processed WAV revision and replace only the selected audio clip's source binding. |



### studio media clip


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`studio media clip add`](../../../reference/studio-media.md#bangs-studio-media-clip-add) | 변경 | Import a video plus its decodable original audio as linked timeline clips. |
| [`studio media clip crop`](../../../reference/studio-media.md#bangs-studio-media-clip-crop) | 변경 | Crop a video/image source in percent; provide width and height or reset=true. |
| [`studio media clip duplicate`](../../../reference/studio-media.md#bangs-studio-media-clip-duplicate) | 변경 | Copy selected clips at the playhead, keeping their relative timing and linked audio. |
| [`studio media clip fit`](../../../reference/studio-media.md#bangs-studio-media-clip-fit) | 변경 | Center and size a video/image with contain, cover or native mode; reset rotation to zero. |
| [`studio media clip flip`](../../../reference/studio-media.md#bangs-studio-media-clip-flip) | 변경 | Set horizontal/vertical mirroring on a video/image; provide at least one direction. |
| [`studio media clip info`](../../../reference/studio-media.md#bangs-studio-media-clip-info) | 읽기 | Read one clip's source bounds, timing, style, locks, links and playback direction. |
| [`studio media clip link`](../../../reference/studio-media.md#bangs-studio-media-clip-link) | 변경 | Link an already aligned video/audio pair for synchronized timing edits; no automatic alignment. |
| [`studio media clip link info`](../../../reference/studio-media.md#bangs-studio-media-clip-link-info) | 읽기 | Read a clip's partner ID, link group and enabled state; not timing measurements. |
| [`studio media clip list`](../../../reference/studio-media.md#bangs-studio-media-clip-list) | 읽기 | List filtered, paginated timeline clips with IDs, times and source paths. |
| [`studio media clip move`](../../../reference/studio-media.md#bangs-studio-media-clip-move) | 변경 | Move selected clips together, or insert them and shift destination clips; linked audio follows once. |
| [`studio media clip remove`](../../../reference/studio-media.md#bangs-studio-media-clip-remove) | 변경 | Delete selected clips and linked partners once in one Undo step; keep all source media files. |
| [`studio media clip split`](../../../reference/studio-media.md#bangs-studio-media-clip-split) | 변경 | Split a clip and its linked partner at an absolute timeline time inside the clip. |
| [`studio media clip trim`](../../../reference/studio-media.md#bangs-studio-media-clip-trim) | 변경 | Change source bounds or timeline duration, retaining the clip and its audio/video link. |
| [`studio media clip unlink`](../../../reference/studio-media.md#bangs-studio-media-clip-unlink) | 변경 | Detach a video/audio pair without deleting clips; restore audio temporarily muted by reverse playback. |
| [`studio media clip update`](../../../reference/studio-media.md#bangs-studio-media-clip-update) | 변경 | Edit one clip, or apply common properties to selected clips atomically; use clip move for bulk timing. |



### studio media export


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`studio media export`](../../../reference/studio-media.md#bangs-studio-media-export) | 변경 | Render MP4/WebM: PCM &lt;=256 MiB, estimated output &lt;=1 GiB. Use export start for a managed job. |
| [`studio media export cancel`](../../../reference/studio-media.md#bangs-studio-media-export-cancel) | 변경 | Request render cancellation before commit; use export status to confirm the final state. |
| [`studio media export start`](../../../reference/studio-media.md#bangs-studio-media-export-start) | 변경 | Queue MP4/WebM (PCM &lt;=256 MiB, estimated output &lt;=1 GiB); return jobId, not a finished file. |
| [`studio media export status`](../../../reference/studio-media.md#bangs-studio-media-export-status) | 읽기 | Read an export job's state, progress, actual output or error without starting another render. |



### studio media frame


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`studio media frame capture`](../../../reference/studio-media.md#bangs-studio-media-frame-capture) | 변경 | Pause, optionally seek, then save one rendered timeline frame as PNG; existing output is replaced. |



### studio media history


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`studio media history redo`](../../../reference/studio-media.md#bangs-studio-media-history-redo) | 변경 | Reapply one undone project edit; return whether a history step was applied. |
| [`studio media history undo`](../../../reference/studio-media.md#bangs-studio-media-history-undo) | 변경 | Undo one available project edit; return whether a history step was applied. |



### studio media image


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`studio media image add`](../../../reference/studio-media.md#bangs-studio-media-image-add) | 변경 | Import an image as a timed clip on a video or elements track. |



### studio media media


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`studio media media list`](../../../reference/studio-media.md#bangs-studio-media-media-list) | 읽기 | List referenced source asset IDs and paths, not timeline clip instances. |
| [`studio media media relink`](../../../reference/studio-media.md#bangs-studio-media-media-relink) | 변경 | Replace one source asset's path and update all clips that reference that asset. |
| [`studio media media validate`](../../../reference/studio-media.md#bangs-studio-media-media-validate) | 읽기 | Check source bindings and file availability; read result.ok and result.missing. |



### studio media project


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`studio media project info`](../../../reference/studio-media.md#bangs-studio-media-project-info) | 읽기 | Read project identity, unsaved state, dimensions, duration and media counts. |
| [`studio media project new`](../../../reference/studio-media.md#bangs-studio-media-project-new) | 변경 | Create an empty project; unsaved work is protected unless discard=true. |
| [`studio media project open`](../../../reference/studio-media.md#bangs-studio-media-project-open) | 변경 | Open a .bmedia project and its source references; save or explicitly discard unsaved work first. |
| [`studio media project save`](../../../reference/studio-media.md#bangs-studio-media-project-save) | 변경 | Save an editable .bmedia file with source paths, not embedded media or a rendered video. |
| [`studio media project update`](../../../reference/studio-media.md#bangs-studio-media-project-update) | 변경 | Change canvas, FPS or master gain and pause playback; FPS edits preserve timing in seconds. |
| [`studio media project validate`](../../../reference/studio-media.md#bangs-studio-media-project-validate) | 읽기 | Check timeline ranges, overlaps, links and source availability; read result.valid and errors. |



### studio media shape


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`studio media shape add`](../../../reference/studio-media.md#bangs-studio-media-shape-add) | 변경 | Create a timed rectangle, circle or triangle on an elements track. |



### studio media subtitle


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`studio media subtitle export`](../../../reference/studio-media.md#bangs-studio-media-subtitle-export) | 변경 | Write marked subtitle cues to an SRT/VTT text file; this does not render or burn in subtitles. |
| [`studio media subtitle import`](../../../reference/studio-media.md#bangs-studio-media-subtitle-import) | 변경 | Import one SRT/VTT path or text body as marked subtitle clips; overlapping cues use separate tracks. |
| [`studio media subtitle list`](../../../reference/studio-media.md#bangs-studio-media-subtitle-list) | 읽기 | List marked subtitle cues with IDs and times; exclude ordinary text overlays. |
| [`studio media subtitle shift`](../../../reference/studio-media.md#bangs-studio-media-subtitle-shift) | 변경 | Move marked subtitle cues on all or one track by a signed time offset. |



### studio media text


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`studio media text add`](../../../reference/studio-media.md#bangs-studio-media-text-add) | 변경 | Create a styled text overlay with its own timeline interval; use subtitle import for SRT/VTT cues. |



### studio media track


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`studio media track add`](../../../reference/studio-media.md#bangs-studio-media-track-add) | 변경 | Create an empty video, audio or elements track; no media is imported. |
| [`studio media track list`](../../../reference/studio-media.md#bangs-studio-media-track-list) | 읽기 | List track IDs, order, kinds, lock/playback states and clip counts. |
| [`studio media track move`](../../../reference/studio-media.md#bangs-studio-media-track-move) | 변경 | Reorder a track within its own kind; clip start times do not move. |
| [`studio media track remove`](../../../reference/studio-media.md#bangs-studio-media-track-remove) | 변경 | Delete a non-primary track and its clips; unlink surviving partners on other tracks. |
| [`studio media track update`](../../../reference/studio-media.md#bangs-studio-media-track-update) | 변경 | Set track name, edit lock, enabled state, mute, gain or same-kind solo state. |



### studio media transition


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`studio media transition add`](../../../reference/studio-media.md#bangs-studio-media-transition-add) | 변경 | Add fade, slide, wipe or alpha blend between adjacent video/image clips on the same track. |
| [`studio media transition list`](../../../reference/studio-media.md#bangs-studio-media-transition-list) | 읽기 | List transition IDs, clip pairs, kinds, timing and stored alpha values. |
| [`studio media transition remove`](../../../reference/studio-media.md#bangs-studio-media-transition-remove) | 변경 | Delete a transition while keeping both participating clips. |
| [`studio media transition update`](../../../reference/studio-media.md#bangs-studio-media-transition-update) | 변경 | Change supplied transition properties only; omitted properties keep their current values. |



### studio media transport


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`studio media transport info`](../../../reference/studio-media.md#bangs-studio-media-transport-info) | 읽기 | Read playhead, playing state, duration, FPS and Undo/Redo availability. |
| [`studio media transport pause`](../../../reference/studio-media.md#bangs-studio-media-transport-pause) | 변경 | Pause at the current position; use transport play to resume. |
| [`studio media transport play`](../../../reference/studio-media.md#bangs-studio-media-transport-play) | 변경 | Start or resume playback; calling again while playing does not pause. |
| [`studio media transport seek`](../../../reference/studio-media.md#bangs-studio-media-transport-seek) | 변경 | Pause and move to a timeline time or frame; provide exactly one of time and frame. |
| [`studio media transport step`](../../../reference/studio-media.md#bangs-studio-media-transport-step) | 변경 | Pause and move by a signed frame count, clamped to the timeline bounds. |



### studio paint ai


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`studio paint ai apply`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-apply) | 변경 | Apply the active background, face, photo or erase preview as one Undo transaction. Expansion and upscale use separate PNG… |
| [`studio paint ai background mask`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-background-mask) | 변경 | Keep/remove a circular region in the completed portrait matte. Requires background remove analysis first; run background preview… |
| [`studio paint ai background preview`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-background-preview) | 변경 | Refresh the current edited matte/background without re-running the model or losing brush corrections. With no matte, starts… |
| [`studio paint ai background remove`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-background-remove) | 변경 | Start portrait background removal for the active image layer; return a job ID. Poll ai status, then use ai apply to commit.… |
| [`studio paint ai background settings`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-background-settings) | 변경 | Set transparent or solid background without applying pixels. Refresh background preview before apply. |
| [`studio paint ai batch cancel`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-batch-cancel) | 변경 | Cancel remaining exports. Completed output files remain intact. |
| [`studio paint ai batch start`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-batch-start) | 변경 | Sequentially export up to 100 colour/detail photos into a new job subfolder. Never touches open documents or overwrites inputs.… |
| [`studio paint ai batch status`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-batch-status) | 읽기 | Read this window-owned export job and result paths. |
| [`studio paint ai blemish accept`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-blemish-accept) | 변경 | Explicitly select candidate IDs for restoration; does not modify the document. |
| [`studio paint ai blemish clear`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-blemish-clear) | 변경 | Clear selected spots and proposed candidates without editing source pixels. |
| [`studio paint ai blemish mark`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-blemish-mark) | 변경 | Mark a manual spot on the selected face. Coordinates/radius are original image pixels. |
| [`studio paint ai blemish preview`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-blemish-preview) | 변경 | Preview local patch healing of selected spots; apply requires mask review. |
| [`studio paint ai blemish propose`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-blemish-propose) | 변경 | Suggest dark local-contrast spots. Does not classify skin conditions or remove anything automatically. |
| [`studio paint ai cancel`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-cancel) | 변경 | Cancel/discard the active background, face, photo or restoration preview and owned model job. Does not edit source pixels,… |
| [`studio paint ai capabilities`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-capabilities) | 읽기 | List actual implementations and unavailable advanced features; never installs a model. |
| [`studio paint ai color reference`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-color-reference) | 변경 | Read one workspace reference photo for global colour statistics; no upload. |
| [`studio paint ai darkcircles preview`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-darkcircles-preview) | 변경 | Preview local under-eye tone correction, not face regeneration. |
| [`studio paint ai eyes preview`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-eyes-preview) | 변경 | Preview conservative eye-white colour correction; geometric mask requires review. |
| [`studio paint ai face analyze`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-face-analyze) | 변경 | Analyze faces in the active raster layer with the approved shared Model Hub recipe. Weights install only after explicit… |
| [`studio paint ai face list`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-face-list) | 변경 | Collect the owned face analysis and list face IDs, confidence and boxes. No image or full landmark arrays are returned. |
| [`studio paint ai face mask`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-face-mask) | 변경 | Refine the currently selected face mask. Restoring stays inside its protected facial region. Invalidates preview and mask… |
| [`studio paint ai face select`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-face-select) | 변경 | Select one face from the current analysis. Does not edit the document. |
| [`studio paint ai makeup preview`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-makeup-preview) | 변경 | Preview lip or cheek colour on one analysed face. |
| [`studio paint ai model install`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-model-install) | 승인 후 변경 | Install only the explicitly selected pinned model through the existing Model Hub after acceptance of its displayed license and… |
| [`studio paint ai panel`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-panel) | 변경 | Show/hide AI retouch controls. Opening does not install models or generate a result; hiding retains the preview but restores… |
| [`studio paint ai photo heal mark`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-photo-heal-mark) | 변경 | Mark dust/small object for local patch restoration, original pixel coordinates. |
| [`studio paint ai photo mask`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-photo-mask) | 변경 | Add/remove a circular mask stroke in original source pixel coordinates. Clear removes only current marks. |
| [`studio paint ai photo preview`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-photo-preview) | 변경 | Preview local photo correction. Hair/clothing use manually painted regions, not automatic segmentation. |
| [`studio paint ai photo region`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-photo-region) | 변경 | Select a semantic region in the current image; not an individual-person selector. |
| [`studio paint ai photo segment`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-photo-segment) | 변경 | Start optional hair/skin/clothing ONNX segmentation. No silent download; review all proposed masks. |
| [`studio paint ai photo select`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-photo-select) | 변경 | Select a local raster operation before painting a manual mask. No extra model required. |
| [`studio paint ai photo status`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-photo-status) | 변경 | Read local retouch preview/mask state. |
| [`studio paint ai photo warp`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-photo-warp) | 변경 | Add bounded local manual displacement. Background in the brushed area may also move; use freeze strokes. |
| [`studio paint ai preset list`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-preset-list) | 읽기 | List built-in portable colour/detail presets; face coordinates are intentionally excluded. |
| [`studio paint ai preset load`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-preset-load) | 변경 | Load a built-in name or .bretouch.json; changes preview settings only. |
| [`studio paint ai preset save`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-preset-save) | 변경 | Save current portable colour/detail recipe to .bretouch.json; no overwrite unless explicit. |
| [`studio paint ai preview fit`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-preview-fit) | 변경 | Fit the active main preview to its viewport. Does not resize the document or change history. |
| [`studio paint ai preview pan`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-preview-pan) | 변경 | Pan the current main preview by viewport CSS pixels; constrained to existing editor bounds. Does not move the image layer. |
| [`studio paint ai preview status`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-preview-status) | 읽기 | Read display-only main-canvas preview state, feature, mode, split, source/result size and zoom. No inference, polling,… |
| [`studio paint ai preview view`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-preview-view) | 변경 | Display original, mask, result or compare on the MAIN canvas. Open ai panel first. Result/compare require a completed feature… |
| [`studio paint ai preview zoom`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-preview-zoom) | 변경 | Set main preview zoom in percent without altering pixels/history. Works for regular and expanded-output preview viewports. |
| [`studio paint ai reshape preview`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-reshape-preview) | 변경 | Preview bounded facial warp. Does not reconstruct background or handle severe occlusion. |
| [`studio paint ai restore export`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-restore-export) | 변경 | Save reviewed restoration/expanded pixels to a NEW PNG path, never overwrite the input. The open document is unchanged. |
| [`studio paint ai restore mask`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-restore-mask) | 변경 | Paint erase/protection strokes in decoded source pixels; no automatic object selection. |
| [`studio paint ai restore preview`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-restore-preview) | 변경 | Run the optional 512px LaMa mask-completion model. Source pixels outside the erase mask are preserved. Expansion exports a new… |
| [`studio paint ai restore select`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-restore-select) | 변경 | Select erase or expand; does not infer, download or edit the document. |
| [`studio paint ai restore status`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-restore-status) | 변경 | Read owned restore task and preview status. Does not download or start inference. |
| [`studio paint ai skin preview`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-skin-preview) | 변경 | Preview conservative skin smoothing/tone from the unchanged original. Review/exclude hair, masks and beard before applying. |
| [`studio paint ai status`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-status) | 변경 | Read shared model and active-feature status. Photo/restore status may collect a completed owned result into preview memory;… |
| [`studio paint ai teeth preview`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-teeth-preview) | 변경 | Preview teeth colour correction; rejects closed/uncertain mouth. |
| [`studio paint ai type list`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-type-list) | 읽기 | List the same supported retouch type IDs and labels shown in the Paint selector. No model requests. |
| [`studio paint ai type select`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-type-select) | 변경 | Select one exact type from ai type list. Invalidates obsolete preview/region state as the UI does; does not render, install, or… |
| [`studio paint ai upscale export`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-upscale-export) | 변경 | Save the completed 2x PNG to a new workspace path; never overwrite. |
| [`studio paint ai upscale preview`](../../../reference/studio-paint-ai.md#bangs-studio-paint-ai-upscale-preview) | 변경 | Start optional tiled Real-ESRGAN 2x. Input must be 32..1024px each side. Document remains unchanged. |



### studio paint animation


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`studio paint animation info`](../../../reference/studio-paint.md#bangs-studio-paint-animation-info) | 읽기 | Return animation playback state, default duration and ordered frame durations. |
| [`studio paint animation play`](../../../reference/studio-paint.md#bangs-studio-paint-animation-play) | 변경 | Play ordered animation frames using per-frame duration metadata with default fallback. |
| [`studio paint animation set default duration`](../../../reference/studio-paint.md#bangs-studio-paint-animation-set-default-duration) | 변경 | Set fallback frame duration in milliseconds for frames without explicit duration metadata. |
| [`studio paint animation set frame duration`](../../../reference/studio-paint.md#bangs-studio-paint-animation-set-frame-duration) | 변경 | Set per-frame duration metadata used by animation playback. |
| [`studio paint animation stop`](../../../reference/studio-paint.md#bangs-studio-paint-animation-stop) | 변경 | Stop animation playback, optionally making all layers visible. |



### studio paint canvas


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`studio paint canvas resize`](../../../reference/studio-paint.md#bangs-studio-paint-canvas-resize) | 변경 | Resize the canvas without resampling layers. Width and height are absolute pixels by default, or signed deltas with… |



### studio paint doc


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`studio paint doc export`](../../../reference/studio-paint.md#bangs-studio-paint-doc-export) | 변경 | Request a browser PNG/JPG/WebP download only; disk save is not confirmed. Prefer doc save path for reliable Bangstick workspace… |
| [`studio paint doc export psd`](../../../reference/studio-paint.md#bangs-studio-paint-doc-export-psd) | 변경 | Write an 8-bit RGB PSD interchange copy. Eligible unchanged imported text, vector masks and Smart Object metadata are retained;… |
| [`studio paint doc export psd source`](../../../reference/studio-paint.md#bangs-studio-paint-doc-export-psd-source) | 변경 | Write the exact retained original PSD/PSB import bytes from a source group, including its original metadata and color precision.… |
| [`studio paint doc import psd`](../../../reference/studio-paint.md#bangs-studio-paint-doc-import-psd) | 변경 | Import a PSD/PSB into a new group in one undo step. Working pixels are RGB8. A bounded original source is retained when it fits;… |
| [`studio paint doc info`](../../../reference/studio-paint.md#bangs-studio-paint-doc-info) | 읽기 | Read canvas size, active layer, selectedLayerIds, layer count, selection and compact history state without changing the document. |
| [`studio paint doc new`](../../../reference/studio-paint.md#bangs-studio-paint-doc-new) | 변경 | Create a blank document at exact width and height, optionally transparent; this replaces the current editor document. |
| [`studio paint doc open data url`](../../../reference/studio-paint.md#bangs-studio-paint-doc-open-data-url) | 변경 | Decode a PNG/JPEG/WebP Data URL and insert it as a new raster layer; use doc open path for workspace files. |
| [`studio paint doc open layered path`](../../../reference/studio-paint.md#bangs-studio-paint-doc-open-layered-path) | 변경 | Open a validated editable .bpaint project from a workspace path. Legacy JSON and bounded gzip projects are supported: file size… |
| [`studio paint doc open path`](../../../reference/studio-paint.md#bangs-studio-paint-doc-open-path) | 변경 | Read a PNG/JPG/WebP from a Bangstick workspace path and insert it as a raster layer; host OS paths are rejected. |
| [`studio paint doc psd info`](../../../reference/studio-paint.md#bangs-studio-paint-doc-psd-info) | 읽기 | Read PSD/PSB dimensions, source bit depth, color mode, layer count and conversion warnings without editing the document. |
| [`studio paint doc quick load`](../../../reference/studio-paint.md#bangs-studio-paint-doc-quick-load) | 변경 | Restore the validated layered document from browser Quick Save localStorage; this replaces the current editor document. |
| [`studio paint doc quick save`](../../../reference/studio-paint.md#bangs-studio-paint-doc-quick-save) | 변경 | Save the layered document to browser localStorage only, limited to 5 MB; this is not a reusable workspace file. |
| [`studio paint doc save data url`](../../../reference/studio-paint.md#bangs-studio-paint-doc-save-data-url) | 읽기 | Return the flattened document as a bounded PNG Data URL without saving a file; fails above the 1 MiB Data URL limit. |
| [`studio paint doc save layered`](../../../reference/studio-paint.md#bangs-studio-paint-doc-save-layered) | 변경 | Download the editable layered Paint project as a .bpaint file; for reliable workspace storage prefer doc save layered path. |
| [`studio paint doc save layered path`](../../../reference/studio-paint.md#bangs-studio-paint-doc-save-layered-path) | 변경 | Write the current editable .bpaint project to a workspace path. Large JSON projects use gzip automatically within the 32 MiB… |
| [`studio paint doc save path`](../../../reference/studio-paint.md#bangs-studio-paint-doc-save-path) | 변경 | Flatten the current document and write PNG/JPG/WebP to an exact Bangstick workspace path; returns the reusable saved path and… |



### studio paint draw


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`studio paint draw line`](../../../reference/studio-paint.md#bangs-studio-paint-draw-line) | 변경 | Create an exact vector line between two canvas coordinates. |
| [`studio paint draw stroke`](../../../reference/studio-paint.md#bangs-studio-paint-draw-stroke) | 변경 | Paint a raster Pencil or Brush stroke on the active pixel or empty layer using canvas-coordinate points. Honors the current… |



### studio paint effect


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`studio paint effect apply`](../../../reference/studio-paint.md#bangs-studio-paint-effect-apply) | 변경 | Apply a miniPaint effect directly to the active layer. |
| [`studio paint effect list`](../../../reference/studio-paint.md#bangs-studio-paint-effect-list) | 읽기 | List registered miniPaint effects and direct command support. |



### studio paint file


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`studio paint file open`](../../../reference/studio-paint.md#bangs-studio-paint-file-open) | 변경 | Open a managed PNG/JPG/JPEG/WebP file in Studio Paint mode. |



### studio paint history


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`studio paint history info`](../../../reference/studio-paint.md#bangs-studio-paint-history-info) | 읽기 | Read undo/redo availability and current history position without changing the document. |
| [`studio paint history redo`](../../../reference/studio-paint.md#bangs-studio-paint-history-redo) | 변경 | Redo exactly one editor history step and report whether state changed; do not repeat the write merely to verify it. |
| [`studio paint history undo`](../../../reference/studio-paint.md#bangs-studio-paint-history-undo) | 변경 | Undo exactly one editor history step and report whether state changed; do not repeat the write merely to verify it. |



### studio paint image


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`studio paint image adjust`](../../../reference/studio-paint.md#bangs-studio-paint-image-adjust) | 변경 | Apply brightness, contrast, saturation, hue, luminance and RGB corrections to a raster layer in one undoable operation. |
| [`studio paint image crop`](../../../reference/studio-paint.md#bangs-studio-paint-image-crop) | 변경 | Crop or expand the canvas. delete_cropped_pixels cuts raster pixels including rotated images; text/vector/retained sources stay… |
| [`studio paint image flip horizontal`](../../../reference/studio-paint.md#bangs-studio-paint-image-flip-horizontal) | 변경 | Flip a raster layer horizontally; optional ID selects the layer, otherwise the active layer is used. |
| [`studio paint image flip vertical`](../../../reference/studio-paint.md#bangs-studio-paint-image-flip-vertical) | 변경 | Flip a raster layer vertically; optional ID selects the layer, otherwise the active layer is used. |
| [`studio paint image resize`](../../../reference/studio-paint.md#bangs-studio-paint-image-resize) | 변경 | Resize layers/canvas with the miniPaint resize engine; choose scope/mode explicitly when the default is not intended. |
| [`studio paint image rotate`](../../../reference/studio-paint.md#bangs-studio-paint-image-rotate) | 변경 | Rotate the selected raster layer by an exact angle and optionally expand the canvas. |
| [`studio paint image set opacity`](../../../reference/studio-paint.md#bangs-studio-paint-image-set-opacity) | 변경 | Set opacity for a raster layer; optional ID selects the layer, otherwise the active layer is used. |
| [`studio paint image translate`](../../../reference/studio-paint.md#bangs-studio-paint-image-translate) | 변경 | Set exact canvas X/Y position for a raster layer; optional ID selects the layer, otherwise the active layer is used. |
| [`studio paint image trim`](../../../reference/studio-paint.md#bangs-studio-paint-image-trim) | 변경 | Trim transparent or optional white borders from the selected raster layer or document using the requested trim scope. |



### studio paint layer


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`studio paint layer advanced transform`](../../../reference/studio-paint-layer.md#bangs-studio-paint-layer-advanced-transform) | 변경 | Transform selected sibling layers/groups while retaining a self-contained editable layered source and control points. Selecting… |
| [`studio paint layer clear`](../../../reference/studio-paint-layer.md#bangs-studio-paint-layer-clear) | 변경 | Clear the specified or active layer as an undoable edit. Pixel/full, transparency and applicable position locks are respected. |
| [`studio paint layer create`](../../../reference/studio-paint-layer.md#bangs-studio-paint-layer-create) | 변경 | Create a blank layer, optionally name it, and return the resulting editor state. |
| [`studio paint layer delete`](../../../reference/studio-paint-layer.md#bangs-studio-paint-layer-delete) | 변경 | Delete the specified layer, or the active layer when ID is omitted, as one undoable edit. |
| [`studio paint layer duplicate`](../../../reference/studio-paint-layer.md#bangs-studio-paint-layer-duplicate) | 변경 | Duplicate the specified layer, or the active layer when ID is omitted, optionally assigning a new name. |
| [`studio paint layer flatten`](../../../reference/studio-paint-layer.md#bangs-studio-paint-layer-flatten) | 변경 | Flatten visible document layers into raster output as one destructive, undoable document edit. |
| [`studio paint layer flip`](../../../reference/studio-paint-layer.md#bangs-studio-paint-layer-flip) | 변경 | Flip selected layers/groups, or the specified layer, horizontally and/or vertically. Original pixels and masks remain editable;… |
| [`studio paint layer free transform`](../../../reference/studio-paint-layer.md#bangs-studio-paint-layer-free-transform) | 변경 | Apply the same session as Ctrl+T to the current pixel selection or selected layers. Geometry is in canvas pixels; rotation in… |
| [`studio paint layer group create`](../../../reference/studio-paint-layer.md#bangs-studio-paint-layer-group-create) | 변경 | Group selected sibling layers, preserving their order. Nested groups are supported; returns the new group ID. |
| [`studio paint layer group move`](../../../reference/studio-paint-layer.md#bangs-studio-paint-layer-group-move) | 변경 | Move selected layer/group roots under a destination group, or to the document root when group_id is omitted. Cycles and locked… |
| [`studio paint layer group ungroup`](../../../reference/studio-paint-layer.md#bangs-studio-paint-layer-group-ungroup) | 변경 | Remove selected group wrappers while preserving children and their visual stack order. Rejects group opacity, active masks,… |
| [`studio paint layer list`](../../../reference/studio-paint-layer.md#bangs-studio-paint-layer-list) | 읽기 | List layer IDs, order, names, types, visibility, opacity, blend mode, clipping, four lock flags, selected and active states;… |
| [`studio paint layer mask apply`](../../../reference/studio-paint-layer.md#bangs-studio-paint-layer-mask-apply) | 변경 | Permanently rasterize a non-group layer with its mask; Undo restores editable original content and mask. Rasterize a group… |
| [`studio paint layer mask create`](../../../reference/studio-paint-layer.md#bangs-studio-paint-layer-mask-create) | 변경 | Add a non-destructive alpha mask from the current selection or reveal/hide all. Selects the mask for editing; does not alter… |
| [`studio paint layer mask delete`](../../../reference/studio-paint-layer.md#bangs-studio-paint-layer-mask-delete) | 변경 | Remove only the mask and reveal the original layer. Undo restores the mask. |
| [`studio paint layer mask edit`](../../../reference/studio-paint-layer.md#bangs-studio-paint-layer-mask-edit) | 변경 | Select an existing mask for brush editing, or return to pixel editing with enabled=false. Does not create a document edit. |
| [`studio paint layer mask info`](../../../reference/studio-paint-layer.md#bangs-studio-paint-layer-mask-info) | 읽기 | Read mask dimensions, enabled/link state, density, feather and current edit target without changing the document. |
| [`studio paint layer mask invert`](../../../reference/studio-paint-layer.md#bangs-studio-paint-layer-mask-invert) | 변경 | Invert the stored mask alpha; source image pixels remain unchanged. |
| [`studio paint layer mask set`](../../../reference/studio-paint-layer.md#bangs-studio-paint-layer-mask-set) | 변경 | Set enabled, linked, density or feather without modifying source pixels. Unlink/link preserves current mask position. |
| [`studio paint layer mask to selection`](../../../reference/studio-paint-layer.md#bangs-studio-paint-layer-mask-to-selection) | 변경 | Load the mask as a document-space alpha selection including partial transparency. |
| [`studio paint layer merge down`](../../../reference/studio-paint-layer.md#bangs-studio-paint-layer-merge-down) | 변경 | Merge the specified or active layer into the layer directly below it as one undoable edit. |
| [`studio paint layer move down`](../../../reference/studio-paint-layer.md#bangs-studio-paint-layer-move-down) | 변경 | Move the specified layer, or the active layer when ID is omitted, one step downward in layer order. |
| [`studio paint layer move up`](../../../reference/studio-paint-layer.md#bangs-studio-paint-layer-move-up) | 변경 | Move the specified layer, or the active layer when ID is omitted, one step upward in layer order. |
| [`studio paint layer rasterize`](../../../reference/studio-paint-layer.md#bangs-studio-paint-layer-rasterize) | 변경 | Convert the specified or active unlocked pixel-content layer to a raster image. Pixel/full locks reject the edit;… |
| [`studio paint layer rename`](../../../reference/studio-paint-layer.md#bangs-studio-paint-layer-rename) | 변경 | Rename the specified layer, or the active layer when ID is omitted, without changing its image content. |
| [`studio paint layer select`](../../../reference/studio-paint-layer.md#bangs-studio-paint-layer-select) | 변경 | Select the exact layer ID. add toggles membership like Ctrl-click; range selects from the selection anchor like Shift-click;… |
| [`studio paint layer set clipping`](../../../reference/studio-paint-layer.md#bangs-studio-paint-layer-set-clipping) | 변경 | Enable or disable clipping on the specified or active layer without replacing its blend mode. Legacy source-atop clipping is… |
| [`studio paint layer set composition`](../../../reference/studio-paint-layer.md#bangs-studio-paint-layer-set-composition) | 변경 | Set the compositing/blend mode on the specified layer, or the active layer when ID is omitted. |
| [`studio paint layer set lock`](../../../reference/studio-paint-layer.md#bangs-studio-paint-layer-set-lock) | 변경 | Set any of all, position, pixels and transparency locks on the specified or active layer. At least one boolean flag is required;… |
| [`studio paint layer set opacity`](../../../reference/studio-paint-layer.md#bangs-studio-paint-layer-set-opacity) | 변경 | Set opacity on the specified layer, or the active layer when ID is omitted. |
| [`studio paint layer set position`](../../../reference/studio-paint-layer.md#bangs-studio-paint-layer-set-position) | 변경 | Set exact canvas X/Y position on the specified layer, or the active layer when ID is omitted. |
| [`studio paint layer set rotation`](../../../reference/studio-paint-layer.md#bangs-studio-paint-layer-set-rotation) | 변경 | Set rotation angle on the specified layer, or the active layer when ID is omitted. |
| [`studio paint layer set size`](../../../reference/studio-paint-layer.md#bangs-studio-paint-layer-set-size) | 변경 | Set exact width and height on the specified layer, or the active layer when ID is omitted. |
| [`studio paint layer set visibility`](../../../reference/studio-paint-layer.md#bangs-studio-paint-layer-set-visibility) | 변경 | Set visibility on the specified layer, or the active layer when ID is omitted. |
| [`studio paint layer transform detach`](../../../reference/studio-paint-layer.md#bangs-studio-paint-layer-transform-detach) | 변경 | Remove the editable source and keep the current pixels, position, mask and layer style. Undo restores the editable source. |
| [`studio paint layer transform info`](../../../reference/studio-paint-layer.md#bangs-studio-paint-layer-transform-info) | 읽기 | Read retained-source dimensions, mode, control points and result bounds without changing the document. |
| [`studio paint layer transform source get`](../../../reference/studio-paint-layer.md#bangs-studio-paint-layer-transform-source-get) | 읽기 | Return a self-contained copy of the retained layered source document. Layer edits on the returned object do not modify the editor. |
| [`studio paint layer transform source set`](../../../reference/studio-paint-layer.md#bangs-studio-paint-layer-transform-source-set) | 변경 | Validate a layered source document, regenerate from the saved control points, and update the same result layer in one undoable… |



### studio paint new


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`studio paint new`](../../../reference/studio-paint.md#bangs-studio-paint-new) | 변경 | Open a new blank Paint image document inside Studio. |



### studio paint ops


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`studio paint ops apply`](../../../reference/studio-paint.md#bangs-studio-paint-ops-apply) | 변경 | Execute 1..64 related undoable Paint editor operations in one call and collapse them into one history entry; on failure… |



### studio paint palette


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`studio paint palette analyze`](../../../reference/studio-paint.md#bangs-studio-paint-palette-analyze) | 읽기 | Count dominant RGB colors on a raster layer while reporting transparency and unique color count. |
| [`studio paint palette apply`](../../../reference/studio-paint.md#bangs-studio-paint-palette-apply) | 변경 | Map every nontransparent raster pixel to the nearest supplied palette color. |
| [`studio paint palette quantize`](../../../reference/studio-paint.md#bangs-studio-paint-palette-quantize) | 변경 | Reduce a raster layer to a bounded median-cut palette while preserving pixel alpha. |



### studio paint pixel


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`studio paint pixel get`](../../../reference/studio-paint.md#bangs-studio-paint-pixel-get) | 읽기 | Read one RGBA pixel from a raster layer using document canvas coordinates. |
| [`studio paint pixel patch`](../../../reference/studio-paint.md#bangs-studio-paint-pixel-patch) | 변경 | Apply a bounded sparse RGBA pixel patch to a raster layer. Pixel items are &#91;dx,dy,r,g,b,a&#93; relative to x/y. |
| [`studio paint pixel set`](../../../reference/studio-paint.md#bangs-studio-paint-pixel-set) | 변경 | Set one raster pixel using document canvas coordinates. |



### studio paint save


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`studio paint save`](../../../reference/studio-paint.md#bangs-studio-paint-save) | 변경 | Save the active editable Paint project as .bpaint. If the current document is an image, create/adopt the same-basename .bpaint… |
| [`studio paint save as`](../../../reference/studio-paint.md#bangs-studio-paint-save-as) | 변경 | Save/update the editable .bpaint project, then create an additional PNG/JPG/JPEG/WebP output file without changing the active… |



### studio paint selection


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`studio paint selection adjust`](../../../reference/studio-paint.md#bangs-studio-paint-selection-adjust) | 변경 | Apply the same settings as the selection preview in one undo step. Output selection preserves the document save state;… |
| [`studio paint selection clear`](../../../reference/studio-paint.md#bangs-studio-paint-selection-clear) | 변경 | Clear the current selection state without deleting selected pixels. |
| [`studio paint selection copy data url`](../../../reference/studio-paint.md#bangs-studio-paint-selection-copy-data-url) | 읽기 | Return the selected raster content as a PNG Data URL without using OS clipboard. |
| [`studio paint selection cut data url`](../../../reference/studio-paint.md#bangs-studio-paint-selection-cut-data-url) | 변경 | Return selected raster pixels as PNG Data URL, clear them from the layer, and clear the selection. |
| [`studio paint selection delete`](../../../reference/studio-paint.md#bangs-studio-paint-selection-delete) | 변경 | Clear the selected rectangle from a raster layer and clear the selection. |
| [`studio paint selection info`](../../../reference/studio-paint.md#bangs-studio-paint-selection-info) | 읽기 | Read the current rectangular selection. |
| [`studio paint selection paste data url`](../../../reference/studio-paint.md#bangs-studio-paint-selection-paste-data-url) | 변경 | Insert PNG/JPEG/WebP Data URL as a raster layer, optionally at canvas coordinates. |
| [`studio paint selection refine`](../../../reference/studio-paint.md#bangs-studio-paint-selection-refine) | 변경 | Refine the current selection with feather, expand, contract, border or smooth. Radius is 0..250 document pixels; preserves… |
| [`studio paint selection select all`](../../../reference/studio-paint.md#bangs-studio-paint-selection-select-all) | 변경 | Select the entire canvas. |
| [`studio paint selection set rect`](../../../reference/studio-paint.md#bangs-studio-paint-selection-set-rect) | 변경 | Set a canvas-coordinate selection rectangle while preserving the current editing tool. |
| [`studio paint selection to layer`](../../../reference/studio-paint.md#bangs-studio-paint-selection-to-layer) | 변경 | Create a new raster layer from the selected rectangle and clear the selection. |



### studio paint shape


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`studio paint shape create`](../../../reference/studio-paint.md#bangs-studio-paint-shape-create) | 변경 | Create a supported miniPaint vector shape by canvas bounds and optional existing shape parameters. |
| [`studio paint shape list`](../../../reference/studio-paint.md#bangs-studio-paint-shape-list) | 읽기 | List miniPaint shape tools and whether direct command creation is supported. |



### studio paint sprite


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`studio paint sprite analyze`](../../../reference/studio-paint-sprite.md#bangs-studio-paint-sprite-analyze) | 읽기 | Analyze a raster layer or workspace image for alpha bounds, grid candidates, and explicit grid occupancy. |
| [`studio paint sprite analyze regions`](../../../reference/studio-paint-sprite.md#bangs-studio-paint-sprite-analyze-regions) | 읽기 | Detect persistent sprite-grid column regions plus residual occupied components from a workspace image or active raster layer.… |
| [`studio paint sprite animation clear`](../../../reference/studio-paint-sprite.md#bangs-studio-paint-sprite-animation-clear) | 변경 | Clear animation grouping metadata from selected frames. |
| [`studio paint sprite animation list`](../../../reference/studio-paint-sprite.md#bangs-studio-paint-sprite-animation-list) | 읽기 | List animation groups stored in sprite frame metadata. |
| [`studio paint sprite animation tag`](../../../reference/studio-paint-sprite.md#bangs-studio-paint-sprite-animation-tag) | 변경 | Assign an animation name, order, loop flag, optional duration, and pivot to selected frames. |
| [`studio paint sprite batch quantize`](../../../reference/studio-paint-sprite.md#bangs-studio-paint-sprite-batch-quantize) | 변경 | Reduce selected raster frames to a shared or per-frame palette in one undoable action. |
| [`studio paint sprite batch resize`](../../../reference/studio-paint-sprite.md#bangs-studio-paint-sprite-batch-resize) | 변경 | Resize selected raster sprite frames together using nearest or smooth filtering. |
| [`studio paint sprite batch trim`](../../../reference/studio-paint-sprite.md#bangs-studio-paint-sprite-batch-trim) | 변경 | Crop transparent borders from selected raster sprite frames as one undoable action. |
| [`studio paint sprite export frames`](../../../reference/studio-paint-sprite.md#bangs-studio-paint-sprite-export-frames) | 변경 | Write selected sprite frames as PNG files to a Bangstick workspace path, optionally creating animation folders, and return… |
| [`studio paint sprite export manifest`](../../../reference/studio-paint-sprite.md#bangs-studio-paint-sprite-export-manifest) | 변경 | Write the current sprite manifest JSON to an exact Bangstick workspace path and return the saved file information. |
| [`studio paint sprite frame list`](../../../reference/studio-paint-sprite.md#bangs-studio-paint-sprite-frame-list) | 읽기 | List sprite frame layers in frame order. |
| [`studio paint sprite manifest`](../../../reference/studio-paint-sprite.md#bangs-studio-paint-sprite-manifest) | 읽기 | Return sprite frame and animation metadata including file names, source rects, pivots, and durations. |
| [`studio paint sprite normalize frames`](../../../reference/studio-paint-sprite.md#bangs-studio-paint-sprite-normalize-frames) | 변경 | Align raster frame visible bounds to a shared bottom-center anchor and optionally resize the canvas. |
| [`studio paint sprite sheet data url`](../../../reference/studio-paint-sprite.md#bangs-studio-paint-sprite-sheet-data-url) | 읽기 | Pack sprite frames into a PNG sprite sheet and return a bounded Data URL. |
| [`studio paint sprite sheet export`](../../../reference/studio-paint-sprite.md#bangs-studio-paint-sprite-sheet-export) | 변경 | Pack sprite frames into a PNG sprite sheet and request a browser download; use workspace export commands when a confirmed… |
| [`studio paint sprite slice grid`](../../../reference/studio-paint-sprite.md#bangs-studio-paint-sprite-slice-grid) | 변경 | Slice the selected unscaled raster sprite sheet into frame layers. |
| [`studio paint sprite validate`](../../../reference/studio-paint-sprite.md#bangs-studio-paint-sprite-validate) | 읽기 | Validate sprite frame indices, animation indices, raster types, dimensions, pivots, durations, loop consistency, and frame-size… |
| [`studio paint sprite validate export`](../../../reference/studio-paint-sprite.md#bangs-studio-paint-sprite-validate-export) | 읽기 | Validate manifest frame paths and exported PNG dimensions; optionally compare every exported frame pixel-for-pixel with… |



### studio paint state


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`studio paint state`](../../../reference/studio-paint.md#bangs-studio-paint-state) | 읽기 | Return one compact LLM-oriented snapshot of document, active layer, selection, tool, history and sprite summary; prefer this… |



### studio paint text


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`studio paint text create`](../../../reference/studio-paint.md#bangs-studio-paint-text-create) | 변경 | Create a vector text layer directly from text and style data. |
| [`studio paint text update`](../../../reference/studio-paint.md#bangs-studio-paint-text-update) | 변경 | Replace text/style and optionally change geometry on an existing text layer. |



### studio paint tool


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`studio paint tool activate`](../../../reference/studio-paint.md#bangs-studio-paint-tool-activate) | 변경 | Activate one tool by exact name; use tool list to discover valid names. |
| [`studio paint tool get options`](../../../reference/studio-paint.md#bangs-studio-paint-tool-get-options) | 읽기 | Read the active tool and its current options without changing editor state. |
| [`studio paint tool list`](../../../reference/studio-paint.md#bangs-studio-paint-tool-list) | 읽기 | List available miniPaint tools and their command-facing names; use before activating an unfamiliar tool. |
| [`studio paint tool set options`](../../../reference/studio-paint.md#bangs-studio-paint-tool-set-options) | 변경 | Set active tool options plus optional global color/opacity in one command; use tool get options to read current values. |



### studio paint view


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`studio paint view grid set`](../../../reference/studio-paint.md#bangs-studio-paint-view-grid-set) | 변경 | Show or hide the editor grid; this changes only view state, not document pixels. |
| [`studio paint view guide insert`](../../../reference/studio-paint.md#bangs-studio-paint-view-guide-insert) | 변경 | Insert a horizontal or vertical guide at an exact canvas position; this changes view/editor state only. |
| [`studio paint view guide remove all`](../../../reference/studio-paint.md#bangs-studio-paint-view-guide-remove-all) | 변경 | Remove all editor guides without changing document pixels. |
| [`studio paint view guide update`](../../../reference/studio-paint.md#bangs-studio-paint-view-guide-update) | 변경 | Move an existing guide by index to an exact canvas position. |
| [`studio paint view zoom fit`](../../../reference/studio-paint.md#bangs-studio-paint-view-zoom-fit) | 변경 | Fit the canvas into the editor viewport without changing document content. |
| [`studio paint view zoom in`](../../../reference/studio-paint.md#bangs-studio-paint-view-zoom-in) | 변경 | Increase editor viewport zoom without changing document pixels or layer data. |
| [`studio paint view zoom original`](../../../reference/studio-paint.md#bangs-studio-paint-view-zoom-original) | 변경 | Set editor viewport to original 100% zoom without changing document content. |
| [`studio paint view zoom out`](../../../reference/studio-paint.md#bangs-studio-paint-view-zoom-out) | 변경 | Decrease editor viewport zoom without changing document pixels or layer data. |



### studio pdf info


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`studio pdf info`](../../../reference/studio-pdf.md#bangs-studio-pdf-info) | 읽기 | Read the active Studio PDF name, page count, current visible page and byte size. |



### studio pdf page


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`studio pdf page text`](../../../reference/studio-pdf.md#bangs-studio-pdf-page-text) | 읽기 | Extract normalized text from one PDF page. If page is omitted, use the currently visible page. |



### studio pdf search


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`studio pdf search`](../../../reference/studio-pdf.md#bangs-studio-pdf-search) | 읽기 | Search normalized PDF text across pages and return bounded page/snippet matches. |



### studio spreadsheet batch


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`studio spreadsheet batch lifecycle`](../../../reference/studio-spreadsheet.md#bangs-studio-spreadsheet-batch-lifecycle) | 변경 | Internal Bangs batch checkpoint callback for Spreadsheet document mutations; do not call directly. |



### studio spreadsheet cell


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`studio spreadsheet cell info`](../../../reference/studio-spreadsheet.md#bangs-studio-spreadsheet-cell-info) | 읽기 | Inspect one A1 cell and return original input, calculated/display value, formula, style, note, merge range and value type. |



### studio spreadsheet column


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`studio spreadsheet column insert`](../../../reference/studio-spreadsheet.md#bangs-studio-spreadsheet-column-insert) | 변경 | Insert one column before the letter such as C in the named or active sheet; do not replay to verify. |
| [`studio spreadsheet column remove`](../../../reference/studio-spreadsheet.md#bangs-studio-spreadsheet-column-remove) | 변경 | Delete the lettered column such as C in the named or active sheet, including its cell contents. |



### studio spreadsheet doc


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`studio spreadsheet doc info`](../../../reference/studio-spreadsheet.md#bangs-studio-spreadsheet-doc-info) | 읽기 | Read workbook title, canonical managed path, active sheet, selection, revision and unsaved-change state. |



### studio spreadsheet export


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`studio spreadsheet export csv`](../../../reference/studio-spreadsheet.md#bangs-studio-spreadsheet-export-csv) | 변경 | Export the active sheet to a new .csv file without changing the active document path; return its canonical path. |
| [`studio spreadsheet export xlsx`](../../../reference/studio-spreadsheet.md#bangs-studio-spreadsheet-export-xlsx) | 변경 | Export the workbook to a new .xlsx file without changing the active document path; return its canonical path. |



### studio spreadsheet file


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`studio spreadsheet file open`](../../../reference/studio-spreadsheet.md#bangs-studio-spreadsheet-file-open) | 변경 | Open a managed .bsheet, .gridline, .xlsx, .xlsm, .csv or .tsv file in Studio Spreadsheet mode. XLSM imports saved cell results… |



### studio spreadsheet find


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`studio spreadsheet find`](../../../reference/studio-spreadsheet.md#bangs-studio-spreadsheet-find) | 읽기 | Search original input, displayed values and notes in the active or named sheet; return bounded previews for up to 500 matches… |



### studio spreadsheet format


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`studio spreadsheet format`](../../../reference/studio-spreadsheet.md#bangs-studio-spreadsheet-format) | 변경 | Apply a style object to an A1 range: bold, italic, underline, fontSize, color, fill, align or format. |



### studio spreadsheet formula


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`studio spreadsheet formula`](../../../reference/studio-spreadsheet.md#bangs-studio-spreadsheet-formula) | 변경 | Set a formula beginning with = in one A1 cell, recalculate and return its calculated value. |



### studio spreadsheet get


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`studio spreadsheet get`](../../../reference/studio-spreadsheet.md#bangs-studio-spreadsheet-get) | 읽기 | Read calculated values and formulas, maximum 10000 cells. |



### studio spreadsheet merge


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`studio spreadsheet merge`](../../../reference/studio-spreadsheet.md#bangs-studio-spreadsheet-merge) | 변경 | Merge an A1 cell range; reject protected sheets and overlaps with an existing merged range. |



### studio spreadsheet new


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`studio spreadsheet new`](../../../reference/studio-spreadsheet.md#bangs-studio-spreadsheet-new) | 변경 | Open a new blank Spreadsheet document inside Studio. |



### studio spreadsheet range


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`studio spreadsheet range clear`](../../../reference/studio-spreadsheet.md#bangs-studio-spreadsheet-range-clear) | 변경 | Clear cell values and formulas in an A1 range, up to 200000 cells; reject protected sheets. |
| [`studio spreadsheet range set`](../../../reference/studio-spreadsheet.md#bangs-studio-spreadsheet-range-set) | 변경 | Set an exact-sized range from a TSV workspace path or a JSON 2D data array. Maximum 200000 cells. |



### studio spreadsheet recalc


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`studio spreadsheet recalc`](../../../reference/studio-spreadsheet.md#bangs-studio-spreadsheet-recalc) | 변경 | Invalidate formula caches, recalculate workbook cells and request a redraw; return workbook state. |



### studio spreadsheet redo


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`studio spreadsheet redo`](../../../reference/studio-spreadsheet.md#bangs-studio-spreadsheet-redo) | 변경 | Redo one undone workbook history step and report whether it changed; each call advances history once. |



### studio spreadsheet row


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`studio spreadsheet row insert`](../../../reference/studio-spreadsheet.md#bangs-studio-spreadsheet-row-insert) | 변경 | Insert one row before the 1-based index in the named or active sheet; do not replay to verify. |
| [`studio spreadsheet row remove`](../../../reference/studio-spreadsheet.md#bangs-studio-spreadsheet-row-remove) | 변경 | Delete one row at the 1-based index in the named or active sheet, including its cell contents. |



### studio spreadsheet save


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`studio spreadsheet save`](../../../reference/studio-spreadsheet.md#bangs-studio-spreadsheet-save) | 변경 | Save the active native Studio spreadsheet document through Studio's managed document lifecycle. |
| [`studio spreadsheet save as`](../../../reference/studio-spreadsheet.md#bangs-studio-spreadsheet-save-as) | 변경 | Save the active Studio spreadsheet workbook as a new native .bsheet document and make that new file the active managed document. |



### studio spreadsheet set


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`studio spreadsheet set`](../../../reference/studio-spreadsheet.md#bangs-studio-spreadsheet-set) | 변경 | Set one A1 cell to text, a finite number or a boolean and return its calculated value; use --json to preserve the value type. |



### studio spreadsheet sheet


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`studio spreadsheet sheet add`](../../../reference/studio-spreadsheet.md#bangs-studio-spreadsheet-sheet-add) | 변경 | Add a sheet with a unique name, up to 256 sheets; return the current workbook state. |
| [`studio spreadsheet sheet list`](../../../reference/studio-spreadsheet.md#bangs-studio-spreadsheet-sheet-list) | 읽기 | List sheet IDs and names, identifying the active sheet and protected sheets. |
| [`studio spreadsheet sheet remove`](../../../reference/studio-spreadsheet.md#bangs-studio-spreadsheet-sheet-remove) | 변경 | Delete the named sheet and its contents; reject protected sheets and removal of the last sheet. |
| [`studio spreadsheet sheet rename`](../../../reference/studio-spreadsheet.md#bangs-studio-spreadsheet-sheet-rename) | 변경 | Rename the sheet named from to the name to; reject protected sheets and invalid names. |
| [`studio spreadsheet sheet select`](../../../reference/studio-spreadsheet.md#bangs-studio-spreadsheet-sheet-select) | 변경 | Make an existing sheet active by its exact name; does not change cell values. |
| [`studio spreadsheet sheet stats`](../../../reference/studio-spreadsheet.md#bangs-studio-spreadsheet-sheet-stats) | 읽기 | Read compact statistics for the active or named sheet: used range, stored/value/formula/style/note cells, merges, rules, charts,… |



### studio spreadsheet undo


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`studio spreadsheet undo`](../../../reference/studio-spreadsheet.md#bangs-studio-spreadsheet-undo) | 변경 | Undo one workbook history step and report whether it changed; each call advances history once. |



### studio spreadsheet unmerge


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`studio spreadsheet unmerge`](../../../reference/studio-spreadsheet.md#bangs-studio-spreadsheet-unmerge) | 변경 | Remove merged regions overlapping the specified A1 range; reject protected sheets. |



### studio spreadsheet used


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`studio spreadsheet used range`](../../../reference/studio-spreadsheet.md#bangs-studio-spreadsheet-used-range) | 읽기 | Read the active or named sheet's rectangular used range and basic stored/value/style cell counts without reading the whole range. |
