# bangs record

List devices, record a screen or audio, or sample frames into timestamped thumbnail sheets.

```bash
bangs record --help
```

[Record a screen and check the saved MP4](../guides/record.md)

## Reference



| Command | Access | Purpose |
| --- | --- | --- |
| [`record`](../../../reference/record.md#bangs-record) | See help | Record a monitor or area to MP4, or audio only to M4A (AAC). Window-only recording is not supported. Closing the recorder UI… |
| [`record atlas`](../../../reference/record.md#bangs-record-atlas) | See help | Sample a video or live monitor/region into PNG/JPEG pages and timestamp/coordinate JSON. Separate jobs; existing MP4 recording… |
| [`record atlas cancel`](../../../reference/record.md#bangs-record-atlas-cancel) | See help | Discard this atlas before file commit. accepted=true is a request; poll status for cancelled. Commit cannot be cancelled. |
| [`record atlas create`](../../../reference/record.md#bangs-record-atlas-create) | See help | Queue an existing-video atlas via FFmpeg; return job_id, not completed output. No Studio window is required. |
| [`record atlas start`](../../../reference/record.md#bangs-record-atlas-start) | See help | Start periodic screen snapshots without recording MP4. Stops at count/duration or atlas stop; return job_id. |
| [`record atlas status`](../../../reference/record.md#bangs-record-atlas-status) | See help | Read this atlas job. Only state=completed confirms image pages and JSON are saved; failed/cancelled are final states. |
| [`record atlas stop`](../../../reference/record.md#bangs-record-atlas-stop) | See help | Finish a live screen atlas with collected frames. Does not stop MP4 recording. Poll status for final output; safe to repeat. |
| [`record sources`](../../../reference/record.md#bangs-record-sources) | See help | List screen sources, audio_inputs microphone IDs and capabilities. For video choose recording=true; refresh after device/display… |
| [`record start`](../../../reference/record.md#bangs-record-start) | See help | Start video with --source/--region, or use --media-type audio without a screen. Returns a recording ID; use status to confirm… |
| [`record status`](../../../reference/record.md#bangs-record-status) | See help | Read session state without starting or stopping it. Only completed means the MP4 or M4A file is finalized. |
| [`record stop`](../../../reference/record.md#bangs-record-stop) | See help | Stop this session and finalize its MP4 or M4A. Safe to repeat; if finalization fails, keep the returned recovery file. |
