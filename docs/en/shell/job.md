# bangs job

Follow a background operation by ID, inspect logs and retrieve its final result.

```bash
bangs job --help
```



## Reference



| Command | Access | Purpose |
| --- | --- | --- |
| [`job`](../../../reference/job.md#bangs-job) | See help | Start background Bash jobs, wait for completion, read logs and results, or stop a job. |
| [`job events`](../../../reference/job.md#bangs-job-events) | See help | Read the latest progress and completion events without waiting or invoking an agent. Normal Bash waits for completion for up to… |
| [`job list`](../../../reference/job.md#bangs-job-list) | See help | List visible jobs newest first. Pass next_cursor to --cursor for older jobs even if new jobs arrive. Sequential --offset pages… |
| [`job logs`](../../../reference/job.md#bangs-job-logs) | See help | Read a bounded snapshot of a background job's accumulated stdout/stderr without following it. Normal Bash waits for completion… |
| [`job result`](../../../reference/job.md#bangs-job-result) | See help | Read the final stored tool result without rerunning the job; returns pending while it is running. Normal Bash waits for… |
| [`job start`](../../../reference/job.md#bangs-job-start) | See help | Start one Bash command as a managed background job and return its job ID without waiting for completion. Normal Bash waits for… |
| [`job status`](../../../reference/job.md#bangs-job-status) | See help | Check a managed background job's state, PID, timing and exit status without waiting. Normal Bash waits for completion for up to… |
| [`job stop`](../../../reference/job.md#bangs-job-stop) | See help | Request termination of a running managed job and its owned subprocesses. Normal Bash waits for completion for up to 60 seconds,… |
| [`job wait`](../../../reference/job.md#bangs-job-wait) | See help | Wait up to 60 seconds for an existing job. Return its final result immediately when ready, otherwise return current state and… |
