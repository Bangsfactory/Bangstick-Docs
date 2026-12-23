# bangs model

모델 공급자·로컬 엔진·공유 자원을 조회합니다. 설치 전 호환성과 저장 공간을 확인하세요.

```bash
bangs model --help
```

[로컬 AI 워크플로 실행 전 점검](../guides/workflow.md)

## 명령어 상세



| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`model`](../../../reference/model.md#bangs-model) | 도움말 확인 | Manage AI connections, models and inference routing. Probe provider connections or CLI executors. Use resources and… |
| [`model catalog`](../../../reference/model.md#bangs-model-catalog) | 도움말 확인 | List configured models, providers, executors, and the current revision. |
| [`model hub`](../../../reference/model.md#bangs-model-hub) | 도움말 확인 | Find models in the Model Hub. For installation alone review files and runtimes with download, then use approve PLAN-ID --wait… |
| [`model hub approve`](../../../reference/model.md#bangs-model-hub-approve) | 도움말 확인 | After explicit user consent, start the reviewed transfer. Use --wait to wait for installation. |
| [`model hub clear-history`](../../../reference/model.md#bangs-model-hub-clear-history) | 도움말 확인 | Clear one finished download record and keep the installed model files. |
| [`model hub download`](../../../reference/model.md#bangs-model-hub-download) | 도움말 확인 | Review the exact model files, runtimes, size and terms. Returns a plan without starting a transfer. Inspect… |
| [`model hub info`](../../../reference/model.md#bangs-model-hub-info) | 도움말 확인 | Read the selected model and its runtime requirements. |
| [`model hub installed`](../../../reference/model.md#bangs-model-hub-installed) | 도움말 확인 | List installed models and their installation IDs. |
| [`model hub pause`](../../../reference/model.md#bangs-model-hub-pause) | 도움말 확인 | Pause a download at a resumable checkpoint. |
| [`model hub remove`](../../../reference/model.md#bangs-model-hub-remove) | 도움말 확인 | Review one installation, or remove it after explicit confirmation. |
| [`model hub restore`](../../../reference/model.md#bangs-model-hub-restore) | 도움말 확인 | Review a saved native workflow's pinned model and runtime on this computer. Returns a plan for approval without transferring… |
| [`model hub retry`](../../../reference/model.md#bangs-model-hub-retry) | 도움말 확인 | Resume a paused or retryable failed download using its saved files. Use --wait before generation. |
| [`model hub runtimes`](../../../reference/model.md#bangs-model-hub-runtimes) | 도움말 확인 | List installed and available generation runtimes, device capabilities, versions, integrity and terms. |
| [`model hub search`](../../../reference/model.md#bangs-model-hub-search) | 도움말 확인 | Search the Model Hub for model IDs and runtime availability. The first page may also include reviewed packages. |
| [`model hub status`](../../../reference/model.md#bangs-model-hub-status) | 도움말 확인 | List download jobs, or give a job ID to see its progress and failure details. |
| [`model hub wait`](../../../reference/model.md#bangs-model-hub-wait) | 도움말 확인 | Wait for the Model Hub download ID to reach installed, paused or failed. Does not start or retry downloads. |
| [`model preview`](../../../reference/model.md#bangs-model-preview) | 도움말 확인 | Validate a resource configuration without saving it. |
| [`model probe`](../../../reference/model.md#bangs-model-probe) | 도움말 확인 | Check a provider connection or CLI executor by its catalog ID. |
| [`model register`](../../../reference/model.md#bangs-model-register) | 도움말 확인 | Save a resource configuration using the catalog revision. |
| [`model remove`](../../../reference/model.md#bangs-model-remove) | 도움말 확인 | Remove a catalog resource, not its program, model files, or credentials. |
| [`model resource-config`](../../../reference/model.md#bangs-model-resource-config) | 도움말 확인 | Update capacity or model assignments on a shared resource. For an LLM grade, supply --target-id and --inference-level. For… |
| [`model resources`](../../../reference/model.md#bangs-model-resources) | 도움말 확인 | Read shared execution resources, grade assignments and measured usage. |
