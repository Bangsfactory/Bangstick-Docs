# bangs generate

Prepare or run a single generation job and check its output. Use workflow for reusable graphs.

```bash
bangs generate --help
```

[Validate a local AI workflow before running it](../guides/workflow.md)

## Reference



| Command | Access | Purpose |
| --- | --- | --- |
| [`generate`](../../../reference/generate.md#bangs-generate) | See help | Run a single image or video job. To save or reuse a .bflow, see bangs workflow prepare --help. |
| [`generate cancel`](../../../reference/generate.md#bangs-generate-cancel) | See help | Cancel this generation operation; does not stop other models or applications. |
| [`generate describe`](../../../reference/generate.md#bangs-generate-describe) | See help | Read the exact generation JSON options, limits and example. No inference. |
| [`generate models`](../../../reference/generate.md#bangs-generate-models) | See help | List local image, video, and image-to-3D generation profiles and readiness. No model load or download. |
| [`generate prepare`](../../../reference/generate.md#bangs-generate-prepare) | See help | Preview required engine/model downloads; explicit confirmation and license acceptance start preparation. Poll generate status,… |
| [`generate result`](../../../reference/generate.md#bangs-generate-result) | See help | Read a verified generation output path or failure. Never regenerates or opens a window. |
| [`generate status`](../../../reference/generate.md#bangs-generate-status) | See help | Read generation job state, or engine/preparation state without an id. Does not regenerate. |
| [`generate submit`](../../../reference/generate.md#bangs-generate-submit) | See help | Queue a local generation request or workflow and return its operationId. Check generate result for saved outputs. |
| [`generate validate`](../../../reference/generate.md#bangs-generate-validate) | See help | Validate generation JSON and destination without running inference or downloading. |
