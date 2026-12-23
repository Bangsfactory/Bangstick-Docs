# bangs script

Filter local text or reuse an approved script. Review inputs and effects before running saved commands.

```bash
bangs script --help
```



## Reference



| Command | Access | Purpose |
| --- | --- | --- |
| [`script`](../../../reference/script.md#bangs-script) | See help | Filter or aggregate local text directly, no registration: bangs script data PATH --match TEXT --op count. See bangs script data… |
| [`script bind`](../../../reference/script.md#bangs-script-bind) | See help | Save an inspected or captured action for reuse in Bash scripts without executing it. |
| [`script data`](../../../reference/script.md#bangs-script-data) | See help | Read-only, no registration. To save a new file, use bangs script export PATH &#91;options&#93; --out FILE when available, never data… |
| [`script export`](../../../reference/script.md#bangs-script-export) | See help | Use directly for a new result file; no registration or separate write. Same filters and aggregates as bangs script data --help… |
| [`script get`](../../../reference/script.md#bangs-script-get) | See help | Read a registered script's stored path, metadata, revision and run command without running it. |
| [`script list`](../../../reference/script.md#bangs-script-list) | See help | List registered Bash script commands and their target associations. |
| [`script register`](../../../reference/script.md#bangs-script-register) | See help | Register only, no execution. Supply --content or --path, not both. |
| [`script remove`](../../../reference/script.md#bangs-script-remove) | See help | Remove one registered script and its internal .sh file. Read bangs script get GROUP/NAME first and supply its revision with… |
| [`script run`](../../../reference/script.md#bangs-script-run) | See help | Run a registered script by GROUP/NAME with positional arguments through managed Bash. Everything after GROUP/NAME is passed as… |
