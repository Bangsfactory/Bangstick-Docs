# bangs decision

Select among options using text, a view or an image. Check the selected option before acting.

```bash
bangs decision --help
```



## Reference



| Command | Access | Purpose |
| --- | --- | --- |
| [`decision`](../../../reference/decision.md#bangs-decision) | See help | Decision model: choose (text), inspect (app UI), vision (screenshot) return a choice only; route recommends command help. These… |
| [`decision choose`](../../../reference/decision.md#bangs-decision-choose) | See help | Choose using supplied text; returns choice/probabilities without executing actions. Example: bangs decision choose 'Which… |
| [`decision inspect`](../../../reference/decision.md#bangs-decision-inspect) | See help | Read one compact inspect page into STATE, then choose from your options; no execution or loop. If inspection_has_more, use… |
| [`decision route`](../../../reference/decision.md#bangs-decision-route) | See help | Find command help for the current next step. Read-only; never executes it. Use known commands directly. |
| [`decision vision`](../../../reference/decision.md#bangs-decision-vision) | See help | Capture TARGET once and choose; no actions or loop. Default scale 0.5; --scale 1 for small text. Text-only models use one… |
