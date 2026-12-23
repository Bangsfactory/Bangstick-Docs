# generate · Bangstick CLI

[All commands](../docs/en/commands.md) · [한국어](../docs/ko/commands.md)

The blocks below describe syntax. Replace placeholders and check the installed help before running a command.


## bangs generate



```text
Usage: bangs generate <command>
Run a single image or video job. To save or reuse a .bflow, see bangs workflow prepare --help.
Commands:
  cancel      Cancel this generation operation; does not stop other models or applications.
  describe    Read the exact generation JSON options, limits and example. No inference.
  models      List local image, video, and image-to-3D generation profiles and readiness. No model load or download.
  prepare     Preview required engine/model downloads; explicit confirmation and license acceptance start preparation. Poll generate status, never repeat submit.
  result      Read a verified generation output path or failure. Never regenerates or opens a window.
  status      Read generation job state, or engine/preparation state without an id. Does not regenerate.
  submit      Queue a local generation request or workflow and return its operationId. Check generate result for saved outputs.
  validate    Validate generation JSON and destination without running inference or downloading.
```



## bangs generate cancel



```text
Usage: bangs generate cancel [--id ID] [--json JSON]
Cancel this generation operation; does not stop other models or applications.
Options:
  --id ID  Exact operationId from submit. No id on status returns engine and preparation state.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs generate describe



```text
Usage: bangs generate describe [--model MODEL] [--task TASK] [--json JSON]
Read the exact generation JSON options, limits and example. No inference.
Options:
  --model MODEL  Exact modelId from generate models.
  --task TASK  Optional task filter: text_to_image, text_to_video, or image_to_3d.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs generate models



```text
Usage: bangs generate models [--task TASK] [--workflow] [--json JSON]
List local image, video, and image-to-3D generation profiles and readiness. No model load or download.
Options:
  --task TASK  Optional task filter: text_to_image, text_to_video, or image_to_3d.
  --workflow  Include pinned workflow catalog choices even when not installed.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs generate prepare



```text
Usage: bangs generate prepare [--model MODEL] [--confirm-download] [--accept-license] [--json JSON]
Preview required engine/model downloads; explicit confirmation and license acceptance start preparation. Poll generate status, never repeat submit.
Options:
  --model MODEL  Exact modelId from generate models.
  --confirm-download  Explicitly approve the displayed optional engine/model downloads. Defaults false.
  --accept-license  Explicit model license acceptance, only after the user reviewed it. Defaults false.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs generate result



```text
Usage: bangs generate result [--id ID] [--json JSON]
Read a verified generation output path or failure. Never regenerates or opens a window.
Options:
  --id ID  Exact operationId from submit. No id on status returns engine and preparation state.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs generate status



```text
Usage: bangs generate status [--id ID] [--json JSON]
Read generation job state, or engine/preparation state without an id. Does not regenerate.
Options:
  --id ID  Exact operationId from submit. No id on status returns engine and preparation state.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs generate submit



```text
Usage: bangs generate submit [--schema-version N] [--operation-id OPERATION-ID] [--task TASK] [--model-id MODEL-ID] [--parameters JSON] [--output JSON] [--workflow JSON] [--inputs JSON] [--json-file JSON-FILE] [--json JSON]
Queue a local generation request or workflow and return its operationId. Check generate result for saved outputs.
Options:
  --schema-version N
  --operation-id OPERATION-ID  Unique request ID. Reusing the ID with identical content returns the existing job.
  --task TASK  text_to_image|text_to_video
  --model-id MODEL-ID  Exact modelId from generate models.
  --parameters JSON  prompt, negative_prompt, width, height, seed, sample_params, and video_frames for video. See generate describe.
  --output JSON  path under /Users, format png for image or webm for video, overwrite false. The parent must exist.
  --workflow JSON  Versioned bangstick.workflow graph. Supply with operationId instead of the legacy task, modelId, parameters, and output fields.
  --inputs JSON  Optional named text values for this workflow run.
  --json-file JSON-FILE  Read the same image, video, or {operationId, workflow} request from a managed /Users/... JSON file (64 KiB maximum). Cannot combine with request fields.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs generate validate



```text
Usage: bangs generate validate [--schema-version N] [--operation-id OPERATION-ID] [--task TASK] [--model-id MODEL-ID] [--parameters JSON] [--output JSON] [--workflow JSON] [--inputs JSON] [--json-file JSON-FILE] [--json JSON]
Validate generation JSON and destination without running inference or downloading.
Options:
  --schema-version N
  --operation-id OPERATION-ID  Unique request ID. Reusing the ID with identical content returns the existing job.
  --task TASK  text_to_image|text_to_video
  --model-id MODEL-ID  Exact modelId from generate models.
  --parameters JSON  prompt, negative_prompt, width, height, seed, sample_params, and video_frames for video. See generate describe.
  --output JSON  path under /Users, format png for image or webm for video, overwrite false. The parent must exist.
  --workflow JSON  Versioned bangstick.workflow graph. Supply with operationId instead of the legacy task, modelId, parameters, and output fields.
  --inputs JSON  Optional named text values for this workflow run.
  --json-file JSON-FILE  Read the same image, video, or {operationId, workflow} request from a managed /Users/... JSON file (64 KiB maximum). Cannot combine with request fields.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```
