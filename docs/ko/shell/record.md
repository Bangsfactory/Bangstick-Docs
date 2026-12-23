# bangs record

장치를 확인하고 화면·소리를 녹화하거나 시간별 프레임을 썸네일 모음으로 만듭니다.

```bash
bangs record --help
```

[화면 녹화와 MP4 저장 확인](../guides/record.md)

## 명령어 상세



| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`record`](../../../reference/record.md#bangs-record) | 도움말 확인 | Record a monitor or area to MP4, or audio only to M4A (AAC). Window-only recording is not supported. Closing the recorder UI… |
| [`record atlas`](../../../reference/record.md#bangs-record-atlas) | 도움말 확인 | Sample a video or live monitor/region into PNG/JPEG pages and timestamp/coordinate JSON. Separate jobs; existing MP4 recording… |
| [`record atlas cancel`](../../../reference/record.md#bangs-record-atlas-cancel) | 도움말 확인 | Discard this atlas before file commit. accepted=true is a request; poll status for cancelled. Commit cannot be cancelled. |
| [`record atlas create`](../../../reference/record.md#bangs-record-atlas-create) | 도움말 확인 | Queue an existing-video atlas via FFmpeg; return job_id, not completed output. No Studio window is required. |
| [`record atlas start`](../../../reference/record.md#bangs-record-atlas-start) | 도움말 확인 | Start periodic screen snapshots without recording MP4. Stops at count/duration or atlas stop; return job_id. |
| [`record atlas status`](../../../reference/record.md#bangs-record-atlas-status) | 도움말 확인 | Read this atlas job. Only state=completed confirms image pages and JSON are saved; failed/cancelled are final states. |
| [`record atlas stop`](../../../reference/record.md#bangs-record-atlas-stop) | 도움말 확인 | Finish a live screen atlas with collected frames. Does not stop MP4 recording. Poll status for final output; safe to repeat. |
| [`record sources`](../../../reference/record.md#bangs-record-sources) | 도움말 확인 | List screen sources, audio_inputs microphone IDs and capabilities. For video choose recording=true; refresh after device/display… |
| [`record start`](../../../reference/record.md#bangs-record-start) | 도움말 확인 | Start video with --source/--region, or use --media-type audio without a screen. Returns a recording ID; use status to confirm… |
| [`record status`](../../../reference/record.md#bangs-record-status) | 도움말 확인 | Read session state without starting or stopping it. Only completed means the MP4 or M4A file is finalized. |
| [`record stop`](../../../reference/record.md#bangs-record-stop) | 도움말 확인 | Stop this session and finalize its MP4 or M4A. Safe to repeat; if finalization fails, keep the returned recovery file. |
