# bangs generate

단일 생성 작업을 준비하거나 실행하고 결과를 확인합니다. 재사용할 그래프는 workflow로 관리하세요.

```bash
bangs generate --help
```

[로컬 AI 워크플로 실행 전 점검](../guides/workflow.md)

## 명령어 상세



| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`generate`](../../../reference/generate.md#bangs-generate) | 도움말 확인 | Run a single image or video job. To save or reuse a .bflow, see bangs workflow prepare --help. |
| [`generate cancel`](../../../reference/generate.md#bangs-generate-cancel) | 도움말 확인 | Cancel this generation operation; does not stop other models or applications. |
| [`generate describe`](../../../reference/generate.md#bangs-generate-describe) | 도움말 확인 | Read the exact generation JSON options, limits and example. No inference. |
| [`generate models`](../../../reference/generate.md#bangs-generate-models) | 도움말 확인 | List local image, video, and image-to-3D generation profiles and readiness. No model load or download. |
| [`generate prepare`](../../../reference/generate.md#bangs-generate-prepare) | 도움말 확인 | Preview required engine/model downloads; explicit confirmation and license acceptance start preparation. Poll generate status,… |
| [`generate result`](../../../reference/generate.md#bangs-generate-result) | 도움말 확인 | Read a verified generation output path or failure. Never regenerates or opens a window. |
| [`generate status`](../../../reference/generate.md#bangs-generate-status) | 도움말 확인 | Read generation job state, or engine/preparation state without an id. Does not regenerate. |
| [`generate submit`](../../../reference/generate.md#bangs-generate-submit) | 도움말 확인 | Queue a local generation request or workflow and return its operationId. Check generate result for saved outputs. |
| [`generate validate`](../../../reference/generate.md#bangs-generate-validate) | 도움말 확인 | Validate generation JSON and destination without running inference or downloading. |
