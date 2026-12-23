# bangs model

Inspect model providers, local engines and shared resources. Check compatibility and storage before installing a model.

```bash
bangs model --help
```

[Validate a local AI workflow before running it](../guides/workflow.md)

## Reference



| Command | Access | Purpose |
| --- | --- | --- |
| [`model`](../../../reference/model.md#bangs-model) | See help | Manage AI connections, models and inference routing. Probe provider connections or CLI executors. Use resources and… |
| [`model catalog`](../../../reference/model.md#bangs-model-catalog) | See help | List configured models, providers, executors, and the current revision. |
| [`model hub`](../../../reference/model.md#bangs-model-hub) | See help | Find models in the Model Hub. For installation alone review files and runtimes with download, then use approve PLAN-ID --wait… |
| [`model hub approve`](../../../reference/model.md#bangs-model-hub-approve) | See help | After explicit user consent, start the reviewed transfer. Use --wait to wait for installation. |
| [`model hub clear-history`](../../../reference/model.md#bangs-model-hub-clear-history) | See help | Clear one finished download record and keep the installed model files. |
| [`model hub download`](../../../reference/model.md#bangs-model-hub-download) | See help | Review the exact model files, runtimes, size and terms. Returns a plan without starting a transfer. Inspect… |
| [`model hub info`](../../../reference/model.md#bangs-model-hub-info) | See help | Read the selected model and its runtime requirements. |
| [`model hub installed`](../../../reference/model.md#bangs-model-hub-installed) | See help | List installed models and their installation IDs. |
| [`model hub pause`](../../../reference/model.md#bangs-model-hub-pause) | See help | Pause a download at a resumable checkpoint. |
| [`model hub remove`](../../../reference/model.md#bangs-model-hub-remove) | See help | Review one installation, or remove it after explicit confirmation. |
| [`model hub restore`](../../../reference/model.md#bangs-model-hub-restore) | See help | Review a saved native workflow's pinned model and runtime on this computer. Returns a plan for approval without transferring… |
| [`model hub retry`](../../../reference/model.md#bangs-model-hub-retry) | See help | Resume a paused or retryable failed download using its saved files. Use --wait before generation. |
| [`model hub runtimes`](../../../reference/model.md#bangs-model-hub-runtimes) | See help | List installed and available generation runtimes, device capabilities, versions, integrity and terms. |
| [`model hub search`](../../../reference/model.md#bangs-model-hub-search) | See help | Search the Model Hub for model IDs and runtime availability. The first page may also include reviewed packages. |
| [`model hub status`](../../../reference/model.md#bangs-model-hub-status) | See help | List download jobs, or give a job ID to see its progress and failure details. |
| [`model hub wait`](../../../reference/model.md#bangs-model-hub-wait) | See help | Wait for the Model Hub download ID to reach installed, paused or failed. Does not start or retry downloads. |
| [`model preview`](../../../reference/model.md#bangs-model-preview) | See help | Validate a resource configuration without saving it. |
| [`model probe`](../../../reference/model.md#bangs-model-probe) | See help | Check a provider connection or CLI executor by its catalog ID. |
| [`model register`](../../../reference/model.md#bangs-model-register) | See help | Save a resource configuration using the catalog revision. |
| [`model remove`](../../../reference/model.md#bangs-model-remove) | See help | Remove a catalog resource, not its program, model files, or credentials. |
| [`model resource-config`](../../../reference/model.md#bangs-model-resource-config) | See help | Update capacity or model assignments on a shared resource. For an LLM grade, supply --target-id and --inference-level. For… |
| [`model resources`](../../../reference/model.md#bangs-model-resources) | See help | Read shared execution resources, grade assignments and measured usage. |
