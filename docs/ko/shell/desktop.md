# bangs desktop

바탕화면 간격·격자·라벨을 관리합니다. 변경 전에 현재 설정 버전을 확인하세요.

```bash
bangs desktop --help
```



## 명령어 상세



| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`desktop`](../../../reference/desktop.md#bangs-desktop) | 도움말 확인 | Read or change desktop icon spacing, grid layout and labels; reset or undo layout settings. Changes persist across restarts;… |
| [`desktop get`](../../../reference/desktop.md#bangs-desktop-get) | 도움말 확인 | Read current settings, supported fields, saved themes and the revision before editing. |
| [`desktop reset`](../../../reference/desktop.md#bangs-desktop-reset) | 도움말 확인 | Reset this section only; never delete desktop files. User-locked fields are protected. |
| [`desktop set`](../../../reference/desktop.md#bangs-desktop-set) | 도움말 확인 | Apply a partial JSON object from --patch or --path (managed Desktop JSON file). Read get first. Validates and durably saves;… |
| [`desktop undo`](../../../reference/desktop.md#bangs-desktop-undo) | 도움말 확인 | Restore the previous settings in this section without touching files or the other section. |
