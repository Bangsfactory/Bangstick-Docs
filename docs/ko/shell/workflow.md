# bangs workflow

모델 확인부터 .bflow 준비와 실행, 결과 조회까지 지원합니다. 재실행 전 기존 작업 상태를 확인하세요.

```bash
bangs workflow --help
```

[로컬 AI 워크플로 실행 전 점검](../guides/workflow.md)

## 명령어 상세



### workflow


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`workflow`](../../../reference/workflow.md#bangs-workflow) | 도움말 확인 | For a new generation use ONLY bangs workflow generate --model OWNER/REPO --task image --prompt TEXT --file PATH.bflow for… |



### workflow cancel


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`workflow cancel`](../../../reference/workflow.md#bangs-workflow-cancel) | 도움말 확인 | Cancel a workflow operation. |



### workflow comfy


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`workflow comfy`](../../../reference/workflow.md#bangs-workflow-comfy) | 도움말 확인 | Bangstick command group. |
| [`workflow comfy discover`](../../../reference/workflow.md#bangs-workflow-comfy-discover) | 도움말 확인 | Find and check creator and public workflows by --repository owner/repo. Match loader slots to safetensors. Inspect… |
| [`workflow comfy list`](../../../reference/workflow.md#bangs-workflow-comfy-list) | 도움말 확인 | List registered local ComfyUI workflows, input ports and output formats for comfy.run. |
| [`workflow comfy prepare`](../../../reference/workflow.md#bangs-workflow-comfy-prepare) | 도움말 확인 | Verify reviewed graph and artifacts, install missing pinned files, launch local ComfyUI, register and save a new .bflow. Use the… |
| [`workflow comfy register`](../../../reference/workflow.md#bangs-workflow-comfy-register) | 도움말 확인 | Register a reviewed local ComfyUI API JSON snapshot. Use --output NODE_ID --format png&#124;wav&#124;mp4&#124;webm&#124;obj. Map optional required… |



### workflow connect


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`workflow connect`](../../../reference/workflow.md#bangs-workflow-connect) | 도움말 확인 | Connect an output port to an available compatible input port. Supply either --file PATH or --session ID. |



### workflow disconnect


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`workflow disconnect`](../../../reference/workflow.md#bangs-workflow-disconnect) | 도움말 확인 | Remove the specified connection. Supply either --file PATH or --session ID. |



### workflow generate


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`workflow generate`](../../../reference/workflow.md#bangs-workflow-generate) | 도움말 확인 | Create one new .bflow, run it once and wait for saved outputs. Start here for native generation. In confirm_changes the agent… |



### workflow history


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`workflow history`](../../../reference/workflow.md#bangs-workflow-history) | 도움말 확인 | List the 20 most recent Studio and CLI runs. Optionally filter to one document with either --file PATH or --session ID. |



### workflow import


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`workflow import`](../../../reference/workflow.md#bangs-workflow-import) | 도움말 확인 | Bangstick command group. |
| [`workflow import comfy`](../../../reference/workflow.md#bangs-workflow-import-comfy) | 도움말 확인 | Import a supported ComfyUI 0.4 editor or API graph for SD 1.5, SD 1.5 IP-Adapter or SDXL LoRA into a new .bflow file. |



### workflow inspect


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`workflow inspect`](../../../reference/workflow.md#bangs-workflow-inspect) | 도움말 확인 | Inspect a Hugging Face image checkpoint before installing. Supply a repository ID, a repository-relative .safetensors file, and… |



### workflow models


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`workflow models`](../../../reference/workflow.md#bangs-workflow-models) | 도움말 확인 | List workflow models and readiness. Use --model with a model ID, installation ID, recipe ID or Hugging Face repository for… |



### workflow new


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`workflow new`](../../../reference/workflow.md#bangs-workflow-new) | 도움말 확인 | Create a template for manual editing. For a new output use workflow generate. For a document alone use workflow prepare.… |



### workflow node


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`workflow node`](../../../reference/workflow.md#bangs-workflow-node) | 도움말 확인 | Bangstick command group. |
| [`workflow node add`](../../../reference/workflow.md#bangs-workflow-node-add) | 도움말 확인 | Add a node. For script.run supply --script GROUP/NAME. For comfy.run supply --recipe ID from workflow comfy list to bind an… |
| [`workflow node move`](../../../reference/workflow.md#bangs-workflow-node-move) | 도움말 확인 | Set a node's position on the Studio canvas. Supply either --file PATH or --session ID. |
| [`workflow node remove`](../../../reference/workflow.md#bangs-workflow-node-remove) | 도움말 확인 | Remove a node and its incident edges. Supply either --file PATH or --session ID. |
| [`workflow node set`](../../../reference/workflow.md#bangs-workflow-node-set) | 도움말 확인 | Set a node setting to a text or numeric value. Supply either --file PATH or --session ID. |



### workflow open


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`workflow open`](../../../reference/workflow.md#bangs-workflow-open) | 도움말 확인 | Open a .bflow document or focus its existing Studio window. Returns a ready editor session ID. |



### workflow prepare


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`workflow prepare`](../../../reference/workflow.md#bangs-workflow-prepare) | 도움말 확인 | Save without running. For a new output call workflow generate directly, even when the model is missing. Create a Studio .bflow… |



### workflow result


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`workflow result`](../../../reference/workflow.md#bangs-workflow-result) | 도움말 확인 | Read workflow outputs and companion file paths. |



### workflow run


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`workflow run`](../../../reference/workflow.md#bangs-workflow-run) | 도움말 확인 | Run a graph. Use --wait to return after saving, otherwise follow nextAction. For multiple requested runs use a distinct… |



### workflow save


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`workflow save`](../../../reference/workflow.md#bangs-workflow-save) | 도움말 확인 | Save the selected Studio draft. Supply --file for an untitled document or a new copy. |



### workflow scripts


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`workflow scripts`](../../../reference/workflow.md#bangs-workflow-scripts) | 도움말 확인 | Find registered scripts by name or description and list their input ports. |



### workflow sessions


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`workflow sessions`](../../../reference/workflow.md#bangs-workflow-sessions) | 도움말 확인 | List open Studio documents, session IDs, paths and unsaved changes. |



### workflow show


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`workflow show`](../../../reference/workflow.md#bangs-workflow-show) | 도움말 확인 | Read the selected graph, including node IDs, settings, positions and edges. Supply either --file PATH or --session ID. |



### workflow status


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`workflow status`](../../../reference/workflow.md#bangs-workflow-status) | 도움말 확인 | Read progress for a workflow operation. |



### workflow types


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`workflow types`](../../../reference/workflow.md#bangs-workflow-types) | 도움말 확인 | List node types, port names and default settings for workflow editing. |



### workflow validate


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`workflow validate`](../../../reference/workflow.md#bangs-workflow-validate) | 도움말 확인 | Check the selected graph, run inputs and model readiness without executing it. Supply either --file PATH or --session ID. |



### workflow wait


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`workflow wait`](../../../reference/workflow.md#bangs-workflow-wait) | 도움말 확인 | Wait for completion, failure or cancellation of a workflow operation. |
