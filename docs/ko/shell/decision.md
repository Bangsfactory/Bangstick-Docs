# bangs decision

텍스트·화면·이미지에 따라 선택지를 고릅니다. 실제 실행 전에 선택 결과를 검토하세요.

```bash
bangs decision --help
```



## 명령어 상세



| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`decision`](../../../reference/decision.md#bangs-decision) | 도움말 확인 | Decision model: choose (text), inspect (app UI), vision (screenshot) return a choice only; route recommends command help. These… |
| [`decision choose`](../../../reference/decision.md#bangs-decision-choose) | 도움말 확인 | Choose using supplied text; returns choice/probabilities without executing actions. Example: bangs decision choose 'Which… |
| [`decision inspect`](../../../reference/decision.md#bangs-decision-inspect) | 도움말 확인 | Read one compact inspect page into STATE, then choose from your options; no execution or loop. If inspection_has_more, use… |
| [`decision route`](../../../reference/decision.md#bangs-decision-route) | 도움말 확인 | Find command help for the current next step. Read-only; never executes it. Use known commands directly. |
| [`decision vision`](../../../reference/decision.md#bangs-decision-vision) | 도움말 확인 | Capture TARGET once and choose; no actions or loop. Default scale 0.5; --scale 1 for small text. Text-only models use one… |
