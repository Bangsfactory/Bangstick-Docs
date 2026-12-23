# bangs workflow

Inspect models, prepare a .bflow document, run a graph and retrieve outputs. Check existing jobs before starting another run.

```bash
bangs workflow --help
```

[Validate a local AI workflow before running it](../guides/workflow.md)

## Reference



### workflow


| Command | Access | Purpose |
| --- | --- | --- |
| [`workflow`](../../../reference/workflow.md#bangs-workflow) | See help | For a new generation use ONLY bangs workflow generate --model OWNER/REPO --task image --prompt TEXT --file PATH.bflow for… |



### workflow cancel


| Command | Access | Purpose |
| --- | --- | --- |
| [`workflow cancel`](../../../reference/workflow.md#bangs-workflow-cancel) | See help | Cancel a workflow operation. |



### workflow comfy


| Command | Access | Purpose |
| --- | --- | --- |
| [`workflow comfy`](../../../reference/workflow.md#bangs-workflow-comfy) | See help | Bangstick command group. |
| [`workflow comfy discover`](../../../reference/workflow.md#bangs-workflow-comfy-discover) | See help | Find and check creator and public workflows by --repository owner/repo. Match loader slots to safetensors. Inspect… |
| [`workflow comfy list`](../../../reference/workflow.md#bangs-workflow-comfy-list) | See help | List registered local ComfyUI workflows, input ports and output formats for comfy.run. |
| [`workflow comfy prepare`](../../../reference/workflow.md#bangs-workflow-comfy-prepare) | See help | Verify reviewed graph and artifacts, install missing pinned files, launch local ComfyUI, register and save a new .bflow. Use the… |
| [`workflow comfy register`](../../../reference/workflow.md#bangs-workflow-comfy-register) | See help | Register a reviewed local ComfyUI API JSON snapshot. Use --output NODE_ID --format png&#124;wav&#124;mp4&#124;webm&#124;obj. Map optional required… |



### workflow connect


| Command | Access | Purpose |
| --- | --- | --- |
| [`workflow connect`](../../../reference/workflow.md#bangs-workflow-connect) | See help | Connect an output port to an available compatible input port. Supply either --file PATH or --session ID. |



### workflow disconnect


| Command | Access | Purpose |
| --- | --- | --- |
| [`workflow disconnect`](../../../reference/workflow.md#bangs-workflow-disconnect) | See help | Remove the specified connection. Supply either --file PATH or --session ID. |



### workflow generate


| Command | Access | Purpose |
| --- | --- | --- |
| [`workflow generate`](../../../reference/workflow.md#bangs-workflow-generate) | See help | Create one new .bflow, run it once and wait for saved outputs. Start here for native generation. In confirm_changes the agent… |



### workflow history


| Command | Access | Purpose |
| --- | --- | --- |
| [`workflow history`](../../../reference/workflow.md#bangs-workflow-history) | See help | List the 20 most recent Studio and CLI runs. Optionally filter to one document with either --file PATH or --session ID. |



### workflow import


| Command | Access | Purpose |
| --- | --- | --- |
| [`workflow import`](../../../reference/workflow.md#bangs-workflow-import) | See help | Bangstick command group. |
| [`workflow import comfy`](../../../reference/workflow.md#bangs-workflow-import-comfy) | See help | Import a supported ComfyUI 0.4 editor or API graph for SD 1.5, SD 1.5 IP-Adapter or SDXL LoRA into a new .bflow file. |



### workflow inspect


| Command | Access | Purpose |
| --- | --- | --- |
| [`workflow inspect`](../../../reference/workflow.md#bangs-workflow-inspect) | See help | Inspect a Hugging Face image checkpoint before installing. Supply a repository ID, a repository-relative .safetensors file, and… |



### workflow models


| Command | Access | Purpose |
| --- | --- | --- |
| [`workflow models`](../../../reference/workflow.md#bangs-workflow-models) | See help | List workflow models and readiness. Use --model with a model ID, installation ID, recipe ID or Hugging Face repository for… |



### workflow new


| Command | Access | Purpose |
| --- | --- | --- |
| [`workflow new`](../../../reference/workflow.md#bangs-workflow-new) | See help | Create a template for manual editing. For a new output use workflow generate. For a document alone use workflow prepare.… |



### workflow node


| Command | Access | Purpose |
| --- | --- | --- |
| [`workflow node`](../../../reference/workflow.md#bangs-workflow-node) | See help | Bangstick command group. |
| [`workflow node add`](../../../reference/workflow.md#bangs-workflow-node-add) | See help | Add a node. For script.run supply --script GROUP/NAME. For comfy.run supply --recipe ID from workflow comfy list to bind an… |
| [`workflow node move`](../../../reference/workflow.md#bangs-workflow-node-move) | See help | Set a node's position on the Studio canvas. Supply either --file PATH or --session ID. |
| [`workflow node remove`](../../../reference/workflow.md#bangs-workflow-node-remove) | See help | Remove a node and its incident edges. Supply either --file PATH or --session ID. |
| [`workflow node set`](../../../reference/workflow.md#bangs-workflow-node-set) | See help | Set a node setting to a text or numeric value. Supply either --file PATH or --session ID. |



### workflow open


| Command | Access | Purpose |
| --- | --- | --- |
| [`workflow open`](../../../reference/workflow.md#bangs-workflow-open) | See help | Open a .bflow document or focus its existing Studio window. Returns a ready editor session ID. |



### workflow prepare


| Command | Access | Purpose |
| --- | --- | --- |
| [`workflow prepare`](../../../reference/workflow.md#bangs-workflow-prepare) | See help | Save without running. For a new output call workflow generate directly, even when the model is missing. Create a Studio .bflow… |



### workflow result


| Command | Access | Purpose |
| --- | --- | --- |
| [`workflow result`](../../../reference/workflow.md#bangs-workflow-result) | See help | Read workflow outputs and companion file paths. |



### workflow run


| Command | Access | Purpose |
| --- | --- | --- |
| [`workflow run`](../../../reference/workflow.md#bangs-workflow-run) | See help | Run a graph. Use --wait to return after saving, otherwise follow nextAction. For multiple requested runs use a distinct… |



### workflow save


| Command | Access | Purpose |
| --- | --- | --- |
| [`workflow save`](../../../reference/workflow.md#bangs-workflow-save) | See help | Save the selected Studio draft. Supply --file for an untitled document or a new copy. |



### workflow scripts


| Command | Access | Purpose |
| --- | --- | --- |
| [`workflow scripts`](../../../reference/workflow.md#bangs-workflow-scripts) | See help | Find registered scripts by name or description and list their input ports. |



### workflow sessions


| Command | Access | Purpose |
| --- | --- | --- |
| [`workflow sessions`](../../../reference/workflow.md#bangs-workflow-sessions) | See help | List open Studio documents, session IDs, paths and unsaved changes. |



### workflow show


| Command | Access | Purpose |
| --- | --- | --- |
| [`workflow show`](../../../reference/workflow.md#bangs-workflow-show) | See help | Read the selected graph, including node IDs, settings, positions and edges. Supply either --file PATH or --session ID. |



### workflow status


| Command | Access | Purpose |
| --- | --- | --- |
| [`workflow status`](../../../reference/workflow.md#bangs-workflow-status) | See help | Read progress for a workflow operation. |



### workflow types


| Command | Access | Purpose |
| --- | --- | --- |
| [`workflow types`](../../../reference/workflow.md#bangs-workflow-types) | See help | List node types, port names and default settings for workflow editing. |



### workflow validate


| Command | Access | Purpose |
| --- | --- | --- |
| [`workflow validate`](../../../reference/workflow.md#bangs-workflow-validate) | See help | Check the selected graph, run inputs and model readiness without executing it. Supply either --file PATH or --session ID. |



### workflow wait


| Command | Access | Purpose |
| --- | --- | --- |
| [`workflow wait`](../../../reference/workflow.md#bangs-workflow-wait) | See help | Wait for completion, failure or cancellation of a workflow operation. |
