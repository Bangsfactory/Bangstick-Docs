# model · Bangstick CLI

[All commands](../docs/en/commands.md) · [한국어](../docs/ko/commands.md)

The blocks below describe syntax. Replace placeholders and check the installed help before running a command.


## bangs model



```text
Usage: bangs model <command>
Manage AI connections, models and inference routing. Probe provider connections or CLI executors. Use resources and resource-config to inspect and update shared capacity and grade assignments. On Windows, if a local model requires a newer CUDA runtime, update the llama.cpp CUDA pack (b12977-official.1) in Settings > AI > Models > Local models > llama.cpp execution engine. Select CUDA and choose Install / retry.
Commands:
- `bangs model catalog` — List configured models, providers, executors, and the current revision.
  hub         Find models in the Model Hub. For installation alone review files and runtimes with download, then use approve PLAN-ID --wait after explicit consent. Check status or use bangs model hub wait JOB-ID if queued. Never infer compatibility from names.
- `bangs model preview --resource "RESOURCE" --id "ID"` — Validate a resource configuration without saving it.
- `bangs model probe --resource "RESOURCE" --id "ID"` — Check a provider connection or CLI executor by its catalog ID.
- `bangs model register --resource "RESOURCE" --id "ID" --expected-revision "EXPECTED-REVISION"` — Save a resource configuration using the catalog revision.
- `bangs model remove --resource "RESOURCE" --id "ID" --expected-revision "EXPECTED-REVISION"` — Remove a catalog resource, not its program, model files, or credentials.
- `bangs model resource-config --resource-id "RESOURCE-ID" --expected-revision "EXPECTED-REVISION"` — Update capacity or model assignments on a shared resource. For an LLM grade, supply --target-id and --inference-level. For decision or embedding, supply --purpose and --id.
- `bangs model resources` — Read shared execution resources, grade assignments and measured usage.
```



## bangs model catalog



```text
Usage: bangs model catalog [--json JSON]
List configured models, providers, executors, and the current revision.
Options:
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs model hub



```text
Usage: bangs model hub <command>
Find models in the Model Hub. For installation alone review files and runtimes with download, then use approve PLAN-ID --wait after explicit consent. Check status or use bangs model hub wait JOB-ID if queued. Never infer compatibility from names.
Commands:
- `bangs model hub approve "PLAN-ID"` — After explicit user consent, start the reviewed transfer. Use --wait to wait for installation.
- `bangs model hub clear-history "JOB-ID"` — Clear one finished download record and keep the installed model files.
- `bangs model hub download "MODEL-ID"` — Review the exact model files, runtimes, size and terms. Returns a plan without starting a transfer. Inspect generation.execution. A storage-only plan cannot run.
- `bangs model hub info "MODEL-ID"` — Read the selected model and its runtime requirements.
- `bangs model hub installed` — List installed models and their installation IDs.
- `bangs model hub pause "JOB-ID"` — Pause a download at a resumable checkpoint.
- `bangs model hub remove "INSTALLATION-ID"` — Review one installation, or remove it after explicit confirmation.
- `bangs model hub restore "FILE"` — Review a saved native workflow's pinned model and runtime on this computer. Returns a plan for approval without transferring weights or editing the document.
- `bangs model hub retry "JOB-ID"` — Resume a paused or retryable failed download using its saved files. Use --wait before generation.
- `bangs model hub runtimes` — List installed and available generation runtimes, device capabilities, versions, integrity and terms.
- `bangs model hub search "QUERY"` — Search the Model Hub for model IDs and runtime availability. The first page may also include reviewed packages.
- `bangs model hub status [JOB-ID]` — List download jobs, or give a job ID to see its progress and failure details.
- `bangs model hub wait "JOB-ID"` — Wait for the Model Hub download ID to reach installed, paused or failed. Does not start or retry downloads.
```



## bangs model hub approve



```text
Usage: bangs model hub approve PLAN-ID [--wait] [--json JSON]
After explicit user consent, start the reviewed transfer. Use --wait to wait for installation.
Arguments:
  PLAN-ID  Exact plan ID from download, after the user reviews and agrees to the listed files, runtimes and terms.
Options:
  --plan-id PLAN-ID  Exact plan ID from download, after the user reviews and agrees to the listed files, runtimes and terms.
  --wait  Wait for model and runtime installation.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs model hub clear-history



```text
Usage: bangs model hub clear-history JOB-ID [--json JSON]
Clear one finished download record and keep the installed model files.
Arguments:
  JOB-ID  Download job ID returned by approve. Status also accepts the plan ID.
Options:
  --job-id JOB-ID  Download job ID returned by approve. Status also accepts the plan ID.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs model hub download



```text
Usage: bangs model hub download MODEL-ID [--format FORMAT] [--revision REVISION] [--primary-file PRIMARY-FILE] [--files JSON] [--quantization QUANTIZATION] [--credential-ref CREDENTIAL-REF] [--require-gpu] [--task TASK] [--json JSON]
Review the exact model files, runtimes, size and terms. Returns a plan without starting a transfer. Inspect generation.execution. A storage-only plan cannot run.
Arguments:
  MODEL-ID  Exact model ID from search. For download, owner/repository selects a reviewed configuration and its runtime when available. If several match, choose an ID from search.
Options:
  --model-id MODEL-ID  Exact model ID from search. For download, owner/repository selects a reviewed configuration and its runtime when available. If several match, choose an ID from search.
  --format FORMAT  gguf|onnx|safetensors|tflite|ckpt
  --revision REVISION  Repository revision to review.
  --primary-file PRIMARY-FILE  Primary file for an ambiguous repository.
  --files JSON  Exact package file set, including the primary file. Use a JSON array.
  --quantization QUANTIZATION  GGUF quantization when selecting a specific variant.
  --credential-ref CREDENTIAL-REF  Existing stored credential reference for gated repositories. Never a raw token.
  --require-gpu  Require a compatible CUDA or Vulkan generation runtime. Reject CPU or unknown paths before download.
  --task TASK  Optional task filter such as llm, embedding, stt, tts or image.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs model hub info



```text
Usage: bangs model hub info MODEL-ID [--json JSON]
Read the selected model and its runtime requirements.
Arguments:
  MODEL-ID  Exact model ID from search. For download, owner/repository selects a reviewed configuration and its runtime when available. If several match, choose an ID from search.
Options:
  --model-id MODEL-ID  Exact model ID from search. For download, owner/repository selects a reviewed configuration and its runtime when available. If several match, choose an ID from search.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs model hub installed



```text
Usage: bangs model hub installed [--limit N] [--offset N] [--json JSON]
List installed models and their installation IDs.
Options:
  --limit N  1..20  Page size. Default 5.
  --offset N  >= 0  Start at this offset.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs model hub pause



```text
Usage: bangs model hub pause JOB-ID [--operation-id OPERATION-ID] [--json JSON]
Pause a download at a resumable checkpoint.
Arguments:
  JOB-ID  Download job ID returned by approve. Status also accepts the plan ID.
Options:
  --job-id JOB-ID  Download job ID returned by approve. Status also accepts the plan ID.
  --operation-id OPERATION-ID  Reuse only for an identical retry of this command.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs model hub remove



```text
Usage: bangs model hub remove INSTALLATION-ID [--confirm] [--remove-model-targets] [--expected-revision EXPECTED-REVISION] [--operation-id OPERATION-ID] [--json JSON]
Review one installation, or remove it after explicit confirmation.
Arguments:
  INSTALLATION-ID  Exact installation ID returned by installed.
Options:
  --installation-id INSTALLATION-ID  Exact installation ID returned by installed.
  --confirm  Confirm removal of this exact model installation. Without it, only review the installation.
  --remove-model-targets  Also detach this installation's configured model targets. Requires the current configuration revision.
  --expected-revision EXPECTED-REVISION  Exact current configuration revision from bangs model catalog.
  --operation-id OPERATION-ID  Reuse only for an identical retry of this command.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs model hub restore



```text
Usage: bangs model hub restore FILE [--credential-ref CREDENTIAL-REF] [--json JSON]
Review a saved native workflow's pinned model and runtime on this computer. Returns a plan for approval without transferring weights or editing the document.
Arguments:
  FILE  Managed .bflow path. Restore only the model and runtime pinned to a generation node in this document.
Options:
  --file FILE  Managed .bflow path. Restore only the model and runtime pinned to a generation node in this document.
  --credential-ref CREDENTIAL-REF  Existing stored credential reference for gated repositories. Never a raw token.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs model hub retry



```text
Usage: bangs model hub retry JOB-ID [--operation-id OPERATION-ID] [--wait] [--json JSON]
Resume a paused or retryable failed download using its saved files. Use --wait before generation.
Arguments:
  JOB-ID  Download job ID returned by approve. Status also accepts the plan ID.
Options:
  --job-id JOB-ID  Download job ID returned by approve. Status also accepts the plan ID.
  --operation-id OPERATION-ID  Reuse only for an identical retry of this command.
  --wait  Wait for model and runtime installation.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs model hub runtimes



```text
Usage: bangs model hub runtimes [--json JSON]
List installed and available generation runtimes, device capabilities, versions, integrity and terms.
Options:
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs model hub search



```text
Usage: bangs model hub search QUERY [--format FORMAT] [--task TASK] [--limit N] [--offset N] [--credential-ref CREDENTIAL-REF] [--json JSON]
Search the Model Hub for model IDs and runtime availability. The first page may also include reviewed packages.
Arguments:
  QUERY  Search phrase or repository name.
Options:
  --query QUERY  Search phrase or repository name.
  --format FORMAT  gguf|onnx|safetensors|tflite|ckpt
  --task TASK  Optional task filter such as llm, embedding, stt, tts or image.
  --limit N  1..20  Page size. Default 5.
  --offset N  >= 0  Start at this offset.
  --credential-ref CREDENTIAL-REF  Existing stored credential reference for gated repositories. Never a raw token.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs model hub status



```text
Usage: bangs model hub status [JOB-ID] [--limit N] [--offset N] [--json JSON]
List download jobs, or give a job ID to see its progress and failure details.
Arguments:
  JOB-ID  Download job ID returned by approve. Status also accepts the plan ID.
Options:
  --job-id JOB-ID  Download job ID returned by approve. Status also accepts the plan ID.
  --limit N  1..20  Page size. Default 5.
  --offset N  >= 0  Start at this offset.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs model hub wait



```text
Usage: bangs model hub wait JOB-ID [--json JSON]
Wait for the Model Hub download ID to reach installed, paused or failed. Does not start or retry downloads.
Arguments:
  JOB-ID  Download job ID returned by approve. Status also accepts the plan ID.
Options:
  --job-id JOB-ID  Download job ID returned by approve. Status also accepts the plan ID.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs model preview



```text
Usage: bangs model preview --resource RESOURCE --id ID [--target-id TARGET-ID] [--display-name DISPLAY-NAME] [--adapter-id ADAPTER-ID] [--catalog-provider-id CATALOG-PROVIDER-ID] [--connection-id CONNECTION-ID] [--base-url-override BASE-URL-OVERRIDE] [--credential-ref CREDENTIAL-REF] [--model-id MODEL-ID] [--model MODEL] [--profile PROFILE] [--transport TRANSPORT] [--executable EXECUTABLE] [--arguments JSON] [--context-window N] [--max-output-tokens N] [--input-token-limit N] [--timeout-seconds N] [--capacity N] [--capabilities JSON] [--replace-existing] [--json JSON]
Validate a resource configuration without saving it.
Options:
  --resource RESOURCE  connection|model|executor
  --id ID  Catalog ID of the resource or model for this operation. Find existing IDs with bangs model catalog.
  --target-id TARGET-ID  Execution target id. Defaults to id for a model and '<id>-target' for an executor.
  --display-name DISPLAY-NAME  User-visible name.
  --adapter-id ADAPTER-ID  Installed adapter id such as ollama, llama_cpp, or openai_compatible.
  --catalog-provider-id CATALOG-PROVIDER-ID  Stable directory provider id such as ollama, llama, openai, or custom.
  --connection-id CONNECTION-ID  Connection id referenced by a model target.
  --base-url-override BASE-URL-OVERRIDE  Optional absolute endpoint override.
  --credential-ref CREDENTIAL-REF  Existing credential reference only. Executors require env:VARIABLE_NAME. Never put a secret value here.
  --model-id MODEL-ID  Provider model id for a model target.
  --model MODEL  Optional Codex App Server model override. ACP uses executor startup arguments instead.
  --profile PROFILE  Optional Codex App Server profile. ACP uses executor startup arguments instead.
  --transport TRANSPORT  Agent protocol adapter id, normally codex_app_server or acp.
  --executable EXECUTABLE  Agent CLI command or absolute executable path.
  --arguments JSON  Startup arguments passed as separate process arguments. Do not include the Codex app-server subcommand.
  --context-window N  1..2147483647  Model context window.
  --max-output-tokens N  1..2147483647  Maximum output tokens, strictly below context_window.
  --input-token-limit N  0..2147483647  Optional model input limit before provider safety; 0 uses the model budget automatically.
  --timeout-seconds N  1..2147483647  Execution timeout in seconds.
  --capacity N  1..2147483647  Maximum concurrent executions.
  --capabilities JSON  Declared capabilities; do not invent unsupported capabilities.
  --replace-existing  Replace a resource with the same id during registration.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs model probe



```text
Usage: bangs model probe --resource RESOURCE --id ID [--json JSON]
Check a provider connection or CLI executor by its catalog ID.
Options:
  --resource RESOURCE  connection|executor
  --id ID  Catalog ID of the resource or model for this operation. Find existing IDs with bangs model catalog.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs model register



```text
Usage: bangs model register --resource RESOURCE --id ID [--target-id TARGET-ID] [--display-name DISPLAY-NAME] [--adapter-id ADAPTER-ID] [--catalog-provider-id CATALOG-PROVIDER-ID] [--connection-id CONNECTION-ID] [--base-url-override BASE-URL-OVERRIDE] [--credential-ref CREDENTIAL-REF] [--model-id MODEL-ID] [--model MODEL] [--profile PROFILE] [--transport TRANSPORT] [--executable EXECUTABLE] [--arguments JSON] [--context-window N] [--max-output-tokens N] [--input-token-limit N] [--timeout-seconds N] [--capacity N] [--capabilities JSON] [--replace-existing] --expected-revision EXPECTED-REVISION [--json JSON]
Save a resource configuration using the catalog revision.
Options:
  --resource RESOURCE  connection|model|executor
  --id ID  Catalog ID of the resource or model for this operation. Find existing IDs with bangs model catalog.
  --target-id TARGET-ID  Execution target id. Defaults to id for a model and '<id>-target' for an executor.
  --display-name DISPLAY-NAME  User-visible name.
  --adapter-id ADAPTER-ID  Installed adapter id such as ollama, llama_cpp, or openai_compatible.
  --catalog-provider-id CATALOG-PROVIDER-ID  Stable directory provider id such as ollama, llama, openai, or custom.
  --connection-id CONNECTION-ID  Connection id referenced by a model target.
  --base-url-override BASE-URL-OVERRIDE  Optional absolute endpoint override.
  --credential-ref CREDENTIAL-REF  Existing credential reference only. Executors require env:VARIABLE_NAME. Never put a secret value here.
  --model-id MODEL-ID  Provider model id for a model target.
  --model MODEL  Optional Codex App Server model override. ACP uses executor startup arguments instead.
  --profile PROFILE  Optional Codex App Server profile. ACP uses executor startup arguments instead.
  --transport TRANSPORT  Agent protocol adapter id, normally codex_app_server or acp.
  --executable EXECUTABLE  Agent CLI command or absolute executable path.
  --arguments JSON  Startup arguments passed as separate process arguments. Do not include the Codex app-server subcommand.
  --context-window N  1..2147483647  Model context window.
  --max-output-tokens N  1..2147483647  Maximum output tokens, strictly below context_window.
  --input-token-limit N  0..2147483647  Optional model input limit before provider safety; 0 uses the model budget automatically.
  --timeout-seconds N  1..2147483647  Execution timeout in seconds.
  --capacity N  1..2147483647  Maximum concurrent executions.
  --capabilities JSON  Declared capabilities; do not invent unsupported capabilities.
  --replace-existing  Replace a resource with the same id during registration.
  --expected-revision EXPECTED-REVISION  Catalog revision returned by catalog; required for mutations.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs model remove



```text
Usage: bangs model remove --resource RESOURCE --id ID --expected-revision EXPECTED-REVISION [--cascade] [--json JSON]
Remove a catalog resource, not its program, model files, or credentials.
Options:
  --resource RESOURCE  connection|model|executor|execution_target
  --id ID  Catalog ID of the resource or model for this operation. Find existing IDs with bangs model catalog.
  --expected-revision EXPECTED-REVISION  Catalog revision returned by catalog; required for mutations.
  --cascade  Also remove dependent catalog records. Does not delete programs, models, keys or user files.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs model resource-config



```text
Usage: bangs model resource-config --resource-id RESOURCE-ID --expected-revision EXPECTED-REVISION [--enabled] [--capacity N] [--target-id TARGET-ID] [--inference-level INFERENCE-LEVEL] [--think THINK] [--purpose PURPOSE] [--id ID] [--unassign] [--json JSON]
Update capacity or model assignments on a shared resource. For an LLM grade, supply --target-id and --inference-level. For decision or embedding, supply --purpose and --id.
Options:
  --resource-id RESOURCE-ID  Shared resource ID returned by resources.
  --expected-revision EXPECTED-REVISION  Catalog revision returned by catalog; required for mutations.
  --enabled  Whether the resource can receive new work.
  --capacity N  1..2147483647  Maximum concurrent executions.
  --target-id TARGET-ID  Execution target id. Defaults to id for a model and '<id>-target' for an executor.
  --inference-level INFERENCE-LEVEL  xhigh|high|mid|light
  --think THINK  default|on|off
  --purpose PURPOSE  llm|decision|embedding
  --id ID  Catalog ID of the resource or model for this operation. Find existing IDs with bangs model catalog.
  --unassign  Remove this purpose / grade assignment only.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs model resources



```text
Usage: bangs model resources [--json JSON]
Read shared execution resources, grade assignments and measured usage.
Options:
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```
