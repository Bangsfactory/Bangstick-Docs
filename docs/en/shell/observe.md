# bangs observe

Watch one managed window for changes during a task. Stop the observation when it is no longer needed.

```bash
bangs observe --help
```



## Reference



| Command | Access | Purpose |
| --- | --- | --- |
| [`observe`](../../../reference/observe.md#bangs-observe) | See help | Watch one Bangstick-managed window during repeated interactions, UI tests or waits for a visible change. |
| [`observe next`](../../../reference/observe.md#bangs-observe-next) | See help | Wait for changes. State-only updates keep the previous image. Apply crops to base_frame. Pass --after with the latest result… |
| [`observe start`](../../../reference/observe.md#bangs-observe-start) | See help | Return the initial view and a private session. Image-capable models receive pixels. Otherwise only UI state is observed. Expires… |
| [`observe stop`](../../../reference/observe.md#bangs-observe-stop) | See help | Stop this task's observation and release its baseline. |
