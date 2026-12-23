# workflow · Bangstick CLI

[All commands](../docs/en/commands.md) · [한국어](../docs/ko/commands.md)

The blocks below describe syntax. Replace placeholders and check the installed help before running a command.


## bangs workflow



```text
Usage: bangs workflow <command>
For a new generation use ONLY bangs workflow generate --model OWNER/REPO --task image --prompt TEXT --file PATH.bflow for images. For other outputs replace image with video, speech, music, sfx, mesh or media. Use media for runtime-declared inputs such as --image, --mask, --reference, --video, --pose-video or --audio. Pass --width W --height H --steps N --cfg C --seed S or --duration N separately when requested. This one command handles Model Hub installation review in confirm_changes, saves a new workflow, runs it once and waits for outputs. Do not run new, prepare or approve first. If the shell detaches wait on that job. For save only use workflow prepare. For an existing document use bangs workflow run --file PATH.bflow --wait. Review missing pins via bangs model hub restore --file PATH.bflow.
Commands:
  cancel      Cancel a workflow operation.
  comfy       Bangstick command group.
  connect     Connect an output port to an available compatible input port. Supply either --file PATH or --session ID.
  disconnect  Remove the specified connection. Supply either --file PATH or --session ID.
  generate    Create one new .bflow, run it once and wait for saved outputs. Start here for native generation. In confirm_changes the agent shows one combined review including any missing Model Hub installation. Use --model OWNER/REPO --task image|video|music|sfx|speech|mesh|media --prompt TEXT --file PATH.bflow. Use --width W --height H or --size WxH. Supply --image for guided video or mesh, omit --prompt for mesh. For runtime media, use --task media and supply the model's declared ports with --image, --mask, --reference through --reference4, --video, --pose-video or --audio. No separate new, prepare or run.
  history     List the 20 most recent Studio and CLI runs. Optionally filter to one document with either --file PATH or --session ID.
  import      Bangstick command group.
  inspect     Inspect a Hugging Face image checkpoint before installing. Supply a repository ID, a repository-relative .safetensors file, and an optional revision.
  models      List workflow models and readiness. Use --model with a model ID, installation ID, recipe ID or Hugging Face repository for files, runtimes and node ports. Use --task to select the node task.
  new         Create a template for manual editing. For a new output use workflow generate. For a document alone use workflow prepare. Templates: empty (default), image, video, mesh, sprite, speech, music, sfx, narration, motion (video to BVH), motion-compare (synchronized side-by-side MP4).
  node        Bangstick command group.
  open        Open a .bflow document or focus its existing Studio window. Returns a ready editor session ID.
  prepare     Save without running. For a new output call workflow generate directly, even when the model is missing. Create a Studio .bflow from the installationId or full OWNER/REPO. Give an unused file path. Skip workflow new. If missing, use bangs model hub download OWNER/REPO --task TASK and after consent approve PLAN-ID --wait, then prepare again. Use --task image, video, speech, music, sfx or mesh. Use --prompt for text and --image for a managed reference. Omit --prompt for mesh. Use numeric settings only for nodes that support them. Match --revision and --device. Use --route builtin to require an installed native engine. Run with bangs workflow run --file PATH --wait.
  result      Read workflow outputs and companion file paths.
  run         Run a graph. Use --wait to return after saving, otherwise follow nextAction. For multiple requested runs use a distinct --operation-id per run. Reuse the ID only to retry the same request. Supply either --file PATH or --session ID.
  save        Save the selected Studio draft. Supply --file for an untitled document or a new copy.
  scripts     Find registered scripts by name or description and list their input ports.
  sessions    List open Studio documents, session IDs, paths and unsaved changes.
  show        Read the selected graph, including node IDs, settings, positions and edges. Supply either --file PATH or --session ID.
  status      Read progress for a workflow operation.
  types       List node types, port names and default settings for workflow editing.
  validate    Check the selected graph, run inputs and model readiness without executing it. Supply either --file PATH or --session ID.
  wait        Wait for completion, failure or cancellation of a workflow operation.
```



## bangs workflow cancel



```text
Usage: bangs workflow cancel --id ID
Cancel a workflow operation.
Options:
  --id ID
```



## bangs workflow comfy



```text
Usage: bangs workflow comfy <command>
Bangstick command group.
Commands:
  discover    Find and check creator and public workflows by --repository owner/repo. Match loader slots to safetensors. Inspect review.artifacts, downloads, localDependencies and changes. Optional --weight chooses an exact repository file, --model selects a local checkpoint. Read-only.
  list        List registered local ComfyUI workflows, input ports and output formats for comfy.run.
  prepare     Verify reviewed graph and artifacts, install missing pinned files, launch local ComfyUI, register and save a new .bflow. Use the same source flags as discover, --digest SHA256 --file /Users/Desktop/example.bflow and optional --image /Users/...png. Then workflow run --file ... --input prompt=...
  register    Register a reviewed local ComfyUI API JSON snapshot. Use --output NODE_ID --format png|wav|mp4|webm|obj. Map optional required ports to literal inputs, e.g. --prompt 6.text --negative 7.text --image 12.image. Runs the graph including its installed custom nodes on local port 8188.
```



## bangs workflow comfy discover



```text
Usage: bangs workflow comfy discover [--repository REPOSITORY] [--revision REVISION] [--source SOURCE] [--model MODEL] [--weight WEIGHT] [--format FORMAT] [--credential-ref CREDENTIAL-REF] [--image IMAGE]
Find and check creator and public workflows by --repository owner/repo. Match loader slots to safetensors. Inspect review.artifacts, downloads, localDependencies and changes. Optional --weight chooses an exact repository file, --model selects a local checkpoint. Read-only.
Options:
  --repository REPOSITORY
  --revision REVISION
  --source SOURCE  Local JSON or an exact listed file within --repository. Quote paths containing spaces.
  --model MODEL
  --weight WEIGHT  Exact safetensors path in --repository. Keep the same flags for prepare.
  --format FORMAT  png or mp4. Use --format mp4 for animated WebP editor examples. Review adjustments and the displayed seed before prepare.
  --credential-ref CREDENTIAL-REF
  --image IMAGE
```



## bangs workflow comfy list



```text
Usage: bangs workflow comfy list
List registered local ComfyUI workflows, input ports and output formats for comfy.run.
```



## bangs workflow comfy prepare



```text
Usage: bangs workflow comfy prepare [--repository REPOSITORY] [--revision REVISION] [--source SOURCE] [--model MODEL] [--weight WEIGHT] [--format FORMAT] [--credential-ref CREDENTIAL-REF] [--image IMAGE] --digest DIGEST --file FILE
Verify reviewed graph and artifacts, install missing pinned files, launch local ComfyUI, register and save a new .bflow. Use the same source flags as discover, --digest SHA256 --file /Users/Desktop/example.bflow and optional --image /Users/...png. Then workflow run --file ... --input prompt=...
Options:
  --repository REPOSITORY
  --revision REVISION
  --source SOURCE  Local JSON or an exact listed file within --repository. Quote paths containing spaces.
  --model MODEL
  --weight WEIGHT  Exact safetensors path in --repository. Keep the same flags for prepare.
  --format FORMAT  png or mp4. Use --format mp4 for animated WebP editor examples. Review adjustments and the displayed seed before prepare.
  --credential-ref CREDENTIAL-REF
  --image IMAGE
  --digest DIGEST
  --file FILE  Managed workspace path, e.g. /Users/Desktop/demo.bflow
```



## bangs workflow comfy register



```text
Usage: bangs workflow comfy register --source SOURCE --name NAME --output OUTPUT --format FORMAT [--prompt PROMPT] [--negative NEGATIVE] [--image IMAGE] [--video VIDEO] [--audio AUDIO]
Register a reviewed local ComfyUI API JSON snapshot. Use --output NODE_ID --format png|wav|mp4|webm|obj. Map optional required ports to literal inputs, e.g. --prompt 6.text --negative 7.text --image 12.image. Runs the graph including its installed custom nodes on local port 8188.
Options:
  --source SOURCE  ComfyUI 0.4 editor or Export Workflow (API) .json in the managed workspace.
  --name NAME
  --output OUTPUT
  --format FORMAT
  --prompt PROMPT
  --negative NEGATIVE
  --image IMAGE
  --video VIDEO
  --audio AUDIO
```



## bangs workflow connect



```text
Usage: bangs workflow connect [--file FILE] [--session SESSION] --from-node FROM-NODE --from-port FROM-PORT --to-node TO-NODE --to-port TO-PORT
Connect an output port to an available compatible input port. Supply either --file PATH or --session ID.
Options:
  --file FILE  Managed workspace path, e.g. /Users/Desktop/demo.bflow
  --session SESSION  Live editor ID from bangs workflow open or bangs workflow sessions.
  --from-node FROM-NODE
  --from-port FROM-PORT
  --to-node TO-NODE
  --to-port TO-PORT
```



## bangs workflow disconnect



```text
Usage: bangs workflow disconnect [--file FILE] [--session SESSION] --from-node FROM-NODE --from-port FROM-PORT --to-node TO-NODE --to-port TO-PORT
Remove the specified connection. Supply either --file PATH or --session ID.
Options:
  --file FILE  Managed workspace path, e.g. /Users/Desktop/demo.bflow
  --session SESSION  Live editor ID from bangs workflow open or bangs workflow sessions.
  --from-node FROM-NODE
  --from-port FROM-PORT
  --to-node TO-NODE
  --to-port TO-PORT
```



## bangs workflow generate



```text
Usage: bangs workflow generate --file FILE --model MODEL [--revision REVISION] [--task TASK] [--prompt PROMPT] [--device DEVICE] [--route ROUTE] [--image IMAGE] [--image2 IMAGE2] [--image3 IMAGE3] [--image4 IMAGE4] [--reference REFERENCE] [--reference2 REFERENCE2] [--reference3 REFERENCE3] [--reference4 REFERENCE4] [--mask MASK] [--pose POSE] [--control CONTROL] [--video VIDEO] [--reference-video REFERENCE-VIDEO] [--control-video CONTROL-VIDEO] [--pose-video POSE-VIDEO] [--audio AUDIO] [--negative NEGATIVE] [--output OUTPUT] [--width WIDTH] [--height HEIGHT] [--steps STEPS] [--cfg CFG] [--seed SEED] [--frames FRAMES] [--fps FPS] [--duration DURATION] [--size SIZE] [--wait]
Create one new .bflow, run it once and wait for saved outputs. Start here for native generation. In confirm_changes the agent shows one combined review including any missing Model Hub installation. Use --model OWNER/REPO --task image|video|music|sfx|speech|mesh|media --prompt TEXT --file PATH.bflow. Use --width W --height H or --size WxH. Supply --image for guided video or mesh, omit --prompt for mesh. For runtime media, use --task media and supply the model's declared ports with --image, --mask, --reference through --reference4, --video, --pose-video or --audio. No separate new, prepare or run.
Options:
  --file FILE  Managed workspace path, e.g. /Users/Desktop/demo.bflow
  --model MODEL
  --revision REVISION
  --task TASK
  --prompt PROMPT
  --device DEVICE
  --route ROUTE
  --image IMAGE
  --image2 IMAGE2
  --image3 IMAGE3
  --image4 IMAGE4
  --reference REFERENCE
  --reference2 REFERENCE2
  --reference3 REFERENCE3
  --reference4 REFERENCE4
  --mask MASK
  --pose POSE
  --control CONTROL
  --video VIDEO
  --reference-video REFERENCE-VIDEO
  --control-video CONTROL-VIDEO
  --pose-video POSE-VIDEO
  --audio AUDIO
  --negative NEGATIVE
  --output OUTPUT
  --width WIDTH
  --height HEIGHT
  --steps STEPS
  --cfg CFG
  --seed SEED
  --frames FRAMES
  --fps FPS
  --duration DURATION
  --size SIZE
  --wait  Wait for final outputs in this command.
```



## bangs workflow history



```text
Usage: bangs workflow history [--file FILE] [--session SESSION]
List the 20 most recent Studio and CLI runs. Optionally filter to one document with either --file PATH or --session ID.
Options:
  --file FILE  Managed workspace path, e.g. /Users/Desktop/demo.bflow
  --session SESSION  Live editor ID from bangs workflow open or bangs workflow sessions.
```



## bangs workflow import



```text
Usage: bangs workflow import <command>
Bangstick command group.
Commands:
  comfy       Import a supported ComfyUI 0.4 editor or API graph for SD 1.5, SD 1.5 IP-Adapter or SDXL LoRA into a new .bflow file.
```



## bangs workflow import comfy



```text
Usage: bangs workflow import comfy --source SOURCE --file FILE
Import a supported ComfyUI 0.4 editor or API graph for SD 1.5, SD 1.5 IP-Adapter or SDXL LoRA into a new .bflow file.
Options:
  --source SOURCE  ComfyUI 0.4 editor or Export Workflow (API) .json in the managed workspace.
  --file FILE  Managed workspace path, e.g. /Users/Desktop/demo.bflow
```



## bangs workflow inspect



```text
Usage: bangs workflow inspect --repository REPOSITORY --checkpoint CHECKPOINT [--revision REVISION]
Inspect a Hugging Face image checkpoint before installing. Supply a repository ID, a repository-relative .safetensors file, and an optional revision.
Options:
  --repository REPOSITORY
  --checkpoint CHECKPOINT
  --revision REVISION
```



## bangs workflow models



```text
Usage: bangs workflow models [--model MODEL] [--task TASK]
List workflow models and readiness. Use --model with a model ID, installation ID, recipe ID or Hugging Face repository for files, runtimes and node ports. Use --task to select the node task.
Options:
  --model MODEL
  --task TASK
```



## bangs workflow new



```text
Usage: bangs workflow new --file FILE [--name NAME] [--template TEMPLATE]
Create a template for manual editing. For a new output use workflow generate. For a document alone use workflow prepare. Templates: empty (default), image, video, mesh, sprite, speech, music, sfx, narration, motion (video to BVH), motion-compare (synchronized side-by-side MP4).
Options:
  --file FILE  Managed workspace path, e.g. /Users/Desktop/demo.bflow
  --name NAME
  --template TEMPLATE
```



## bangs workflow node



```text
Usage: bangs workflow node <command>
Bangstick command group.
Commands:
  add         Add a node. For script.run supply --script GROUP/NAME. For comfy.run supply --recipe ID from workflow comfy list to bind an exact local graph and typed ports. Supply either --file PATH or --session ID.
  move        Set a node's position on the Studio canvas. Supply either --file PATH or --session ID.
  remove      Remove a node and its incident edges. Supply either --file PATH or --session ID.
  set         Set a node setting to a text or numeric value. Supply either --file PATH or --session ID.
```



## bangs workflow node add



```text
Usage: bangs workflow node add [--file FILE] [--session SESSION] --type TYPE [--script SCRIPT] [--recipe RECIPE] [--id ID] [--x N] [--y N]
Add a node. For script.run supply --script GROUP/NAME. For comfy.run supply --recipe ID from workflow comfy list to bind an exact local graph and typed ports. Supply either --file PATH or --session ID.
Options:
  --file FILE  Managed workspace path, e.g. /Users/Desktop/demo.bflow
  --session SESSION  Live editor ID from bangs workflow open or bangs workflow sessions.
  --type TYPE
  --script SCRIPT
  --recipe RECIPE
  --id ID
  --x N
  --y N
```



## bangs workflow node move



```text
Usage: bangs workflow node move [--file FILE] [--session SESSION] --node NODE --x N --y N
Set a node's position on the Studio canvas. Supply either --file PATH or --session ID.
Options:
  --file FILE  Managed workspace path, e.g. /Users/Desktop/demo.bflow
  --session SESSION  Live editor ID from bangs workflow open or bangs workflow sessions.
  --node NODE
  --x N
  --y N
```



## bangs workflow node remove



```text
Usage: bangs workflow node remove [--file FILE] [--session SESSION] --node NODE
Remove a node and its incident edges. Supply either --file PATH or --session ID.
Options:
  --file FILE  Managed workspace path, e.g. /Users/Desktop/demo.bflow
  --session SESSION  Live editor ID from bangs workflow open or bangs workflow sessions.
  --node NODE
```



## bangs workflow node set



```text
Usage: bangs workflow node set [--file FILE] [--session SESSION] --node NODE --key KEY --value VALUE
Set a node setting to a text or numeric value. Supply either --file PATH or --session ID.
Options:
  --file FILE  Managed workspace path, e.g. /Users/Desktop/demo.bflow
  --session SESSION  Live editor ID from bangs workflow open or bangs workflow sessions.
  --node NODE
  --key KEY
  --value VALUE
```



## bangs workflow open



```text
Usage: bangs workflow open --file FILE
Open a .bflow document or focus its existing Studio window. Returns a ready editor session ID.
Options:
  --file FILE  Managed workspace path, e.g. /Users/Desktop/demo.bflow
```



## bangs workflow prepare



```text
Usage: bangs workflow prepare --file FILE --model MODEL [--revision REVISION] [--task TASK] [--prompt PROMPT] [--device DEVICE] [--route ROUTE] [--image IMAGE] [--image2 IMAGE2] [--image3 IMAGE3] [--image4 IMAGE4] [--reference REFERENCE] [--reference2 REFERENCE2] [--reference3 REFERENCE3] [--reference4 REFERENCE4] [--mask MASK] [--pose POSE] [--control CONTROL] [--video VIDEO] [--reference-video REFERENCE-VIDEO] [--control-video CONTROL-VIDEO] [--pose-video POSE-VIDEO] [--audio AUDIO] [--negative NEGATIVE] [--output OUTPUT] [--width WIDTH] [--height HEIGHT] [--steps STEPS] [--cfg CFG] [--seed SEED] [--frames FRAMES] [--fps FPS] [--duration DURATION]
Save without running. For a new output call workflow generate directly, even when the model is missing. Create a Studio .bflow from the installationId or full OWNER/REPO. Give an unused file path. Skip workflow new. If missing, use bangs model hub download OWNER/REPO --task TASK and after consent approve PLAN-ID --wait, then prepare again. Use --task image, video, speech, music, sfx or mesh. Use --prompt for text and --image for a managed reference. Omit --prompt for mesh. Use numeric settings only for nodes that support them. Match --revision and --device. Use --route builtin to require an installed native engine. Run with bangs workflow run --file PATH --wait.
Options:
  --file FILE  Managed workspace path, e.g. /Users/Desktop/demo.bflow
  --model MODEL
  --revision REVISION
  --task TASK
  --prompt PROMPT
  --device DEVICE
  --route ROUTE
  --image IMAGE
  --image2 IMAGE2
  --image3 IMAGE3
  --image4 IMAGE4
  --reference REFERENCE
  --reference2 REFERENCE2
  --reference3 REFERENCE3
  --reference4 REFERENCE4
  --mask MASK
  --pose POSE
  --control CONTROL
  --video VIDEO
  --reference-video REFERENCE-VIDEO
  --control-video CONTROL-VIDEO
  --pose-video POSE-VIDEO
  --audio AUDIO
  --negative NEGATIVE
  --output OUTPUT
  --width WIDTH
  --height HEIGHT
  --steps STEPS
  --cfg CFG
  --seed SEED
  --frames FRAMES
  --fps FPS
  --duration DURATION
```



## bangs workflow result



```text
Usage: bangs workflow result --id ID
Read workflow outputs and companion file paths.
Options:
  --id ID
```



## bangs workflow run



```text
Usage: bangs workflow run [--file FILE] [--session SESSION] [--input NAME=VALUE [NAME=VALUE ...]] [--operation-id OPERATION-ID] [--wait]
Run a graph. Use --wait to return after saving, otherwise follow nextAction. For multiple requested runs use a distinct --operation-id per run. Reuse the ID only to retry the same request. Supply either --file PATH or --session ID.
Options:
  --file FILE  Managed workspace path, e.g. /Users/Desktop/demo.bflow
  --session SESSION  Live editor ID from bangs workflow open or bangs workflow sessions.
  --input NAME=VALUE [NAME=VALUE ...]  Set a named text input for this run (NAME=VALUE). Repeat --input for other names.
  --operation-id OPERATION-ID
  --wait  Wait for final outputs in this command.
```



## bangs workflow save



```text
Usage: bangs workflow save --session SESSION [--file FILE]
Save the selected Studio draft. Supply --file for an untitled document or a new copy.
Options:
  --session SESSION  Live editor ID from bangs workflow open or bangs workflow sessions.
  --file FILE  Managed workspace path, e.g. /Users/Desktop/demo.bflow
```



## bangs workflow scripts



```text
Usage: bangs workflow scripts [--query QUERY]
Find registered scripts by name or description and list their input ports.
Options:
  --query QUERY
```



## bangs workflow sessions



```text
Usage: bangs workflow sessions
List open Studio documents, session IDs, paths and unsaved changes.
```



## bangs workflow show



```text
Usage: bangs workflow show [--file FILE] [--session SESSION]
Read the selected graph, including node IDs, settings, positions and edges. Supply either --file PATH or --session ID.
Options:
  --file FILE  Managed workspace path, e.g. /Users/Desktop/demo.bflow
  --session SESSION  Live editor ID from bangs workflow open or bangs workflow sessions.
```



## bangs workflow status



```text
Usage: bangs workflow status --id ID
Read progress for a workflow operation.
Options:
  --id ID
```



## bangs workflow types



```text
Usage: bangs workflow types
List node types, port names and default settings for workflow editing.
```



## bangs workflow validate



```text
Usage: bangs workflow validate [--file FILE] [--session SESSION] [--input NAME=VALUE [NAME=VALUE ...]]
Check the selected graph, run inputs and model readiness without executing it. Supply either --file PATH or --session ID.
Options:
  --file FILE  Managed workspace path, e.g. /Users/Desktop/demo.bflow
  --session SESSION  Live editor ID from bangs workflow open or bangs workflow sessions.
  --input NAME=VALUE [NAME=VALUE ...]  Set a named text input for this run (NAME=VALUE). Repeat --input for other names.
```



## bangs workflow wait



```text
Usage: bangs workflow wait --id ID
Wait for completion, failure or cancellation of a workflow operation.
Options:
  --id ID
```
