# bangs job

백그라운드 작업 ID로 상태와 로그, 최종 결과를 확인합니다.

```bash
bangs job --help
```



## 명령어 상세



| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`job`](../../../reference/job.md#bangs-job) | 도움말 확인 | Start background Bash jobs, wait for completion, read logs and results, or stop a job. |
| [`job events`](../../../reference/job.md#bangs-job-events) | 도움말 확인 | Read the latest progress and completion events without waiting or invoking an agent. Normal Bash waits for completion for up to… |
| [`job list`](../../../reference/job.md#bangs-job-list) | 도움말 확인 | List visible jobs newest first. Pass next_cursor to --cursor for older jobs even if new jobs arrive. Sequential --offset pages… |
| [`job logs`](../../../reference/job.md#bangs-job-logs) | 도움말 확인 | Read a bounded snapshot of a background job's accumulated stdout/stderr without following it. Normal Bash waits for completion… |
| [`job result`](../../../reference/job.md#bangs-job-result) | 도움말 확인 | Read the final stored tool result without rerunning the job; returns pending while it is running. Normal Bash waits for… |
| [`job start`](../../../reference/job.md#bangs-job-start) | 도움말 확인 | Start one Bash command as a managed background job and return its job ID without waiting for completion. Normal Bash waits for… |
| [`job status`](../../../reference/job.md#bangs-job-status) | 도움말 확인 | Check a managed background job's state, PID, timing and exit status without waiting. Normal Bash waits for completion for up to… |
| [`job stop`](../../../reference/job.md#bangs-job-stop) | 도움말 확인 | Request termination of a running managed job and its owned subprocesses. Normal Bash waits for completion for up to 60 seconds,… |
| [`job wait`](../../../reference/job.md#bangs-job-wait) | 도움말 확인 | Wait up to 60 seconds for an existing job. Return its final result immediately when ready, otherwise return current state and… |
