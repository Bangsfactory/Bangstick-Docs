# bangs script

로컬 텍스트를 필터링하거나 스크립트를 재사용합니다. 실행 전 입력값과 변경 범위를 확인하세요.

```bash
bangs script --help
```



## 명령어 상세



| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`script`](../../../reference/script.md#bangs-script) | 도움말 확인 | Filter or aggregate local text directly, no registration: bangs script data PATH --match TEXT --op count. See bangs script data… |
| [`script bind`](../../../reference/script.md#bangs-script-bind) | 도움말 확인 | Save an inspected or captured action for reuse in Bash scripts without executing it. |
| [`script data`](../../../reference/script.md#bangs-script-data) | 도움말 확인 | Read-only, no registration. To save a new file, use bangs script export PATH &#91;options&#93; --out FILE when available, never data… |
| [`script export`](../../../reference/script.md#bangs-script-export) | 도움말 확인 | Use directly for a new result file; no registration or separate write. Same filters and aggregates as bangs script data --help… |
| [`script get`](../../../reference/script.md#bangs-script-get) | 도움말 확인 | Read a registered script's stored path, metadata, revision and run command without running it. |
| [`script list`](../../../reference/script.md#bangs-script-list) | 도움말 확인 | List registered Bash script commands and their target associations. |
| [`script register`](../../../reference/script.md#bangs-script-register) | 도움말 확인 | Register only, no execution. Supply --content or --path, not both. |
| [`script remove`](../../../reference/script.md#bangs-script-remove) | 도움말 확인 | Remove one registered script and its internal .sh file. Read bangs script get GROUP/NAME first and supply its revision with… |
| [`script run`](../../../reference/script.md#bangs-script-run) | 도움말 확인 | Run a registered script by GROUP/NAME with positional arguments through managed Bash. Everything after GROUP/NAME is passed as… |
