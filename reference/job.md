# job · Bangstick CLI

[All commands](../docs/en/commands.md) · [한국어](../docs/ko/commands.md)

The blocks below describe syntax. Replace placeholders and check the installed help before running a command.


## bangs job



```text
Usage: bangs job <command>
Start background Bash jobs, wait for completion, read logs and results, or stop a job.
Commands:
  events      Read the latest progress and completion events without waiting or invoking an agent. Normal Bash waits for completion for up to 60 seconds, then returns pending with a job ID while the same command continues. Continue in the same turn using any available tools. job wait returns the final result immediately on completion, or the current state and recent output after at most another 60 seconds. You decide whether to wait again, use other tools, or finish the turn. Job events update status only; they never start another model turn. No elapsed-time execution limit is imposed. Stop explicitly with bangs job stop JOB_ID. Use job status/logs/result/events for nonblocking snapshots; never relaunch the original command to check it. Wait for an existing job with bangs job wait JOB_ID. For scheduled work, check bangs --help: schedule is available only in an agent session. job start is an optional immediate-detach form for external shell programs. It does not carry a managed bangs bridge. Do not add nohup or & inside job start. App shutdown requests cancellation; jobs are not resumed after restart. Historical running records after a crash are unknown, not successful. Never kill by an old PID.
  list        List visible jobs newest first. Pass next_cursor to --cursor for older jobs even if new jobs arrive. Sequential --offset pages also resume from the previous page in this conversation. Start at zero to refresh. Normal Bash waits for completion for up to 60 seconds, then returns pending with a job ID while the same command continues. Continue in the same turn using any available tools. job wait returns the final result immediately on completion, or the current state and recent output after at most another 60 seconds. You decide whether to wait again, use other tools, or finish the turn. Job events update status only; they never start another model turn. No elapsed-time execution limit is imposed. Stop explicitly with bangs job stop JOB_ID. Use job status/logs/result/events for nonblocking snapshots; never relaunch the original command to check it. Wait for an existing job with bangs job wait JOB_ID. For scheduled work, check bangs --help: schedule is available only in an agent session. job start is an optional immediate-detach form for external shell programs. It does not carry a managed bangs bridge. Do not add nohup or & inside job start. App shutdown requests cancellation; jobs are not resumed after restart. Historical running records after a crash are unknown, not successful. Never kill by an old PID.
  logs        Read a bounded snapshot of a background job's accumulated stdout/stderr without following it. Normal Bash waits for completion for up to 60 seconds, then returns pending with a job ID while the same command continues. Continue in the same turn using any available tools. job wait returns the final result immediately on completion, or the current state and recent output after at most another 60 seconds. You decide whether to wait again, use other tools, or finish the turn. Job events update status only; they never start another model turn. No elapsed-time execution limit is imposed. Stop explicitly with bangs job stop JOB_ID. Use job status/logs/result/events for nonblocking snapshots; never relaunch the original command to check it. Wait for an existing job with bangs job wait JOB_ID. For scheduled work, check bangs --help: schedule is available only in an agent session. job start is an optional immediate-detach form for external shell programs. It does not carry a managed bangs bridge. Do not add nohup or & inside job start. App shutdown requests cancellation; jobs are not resumed after restart. Historical running records after a crash are unknown, not successful. Never kill by an old PID.
  result      Read the final stored tool result without rerunning the job; returns pending while it is running. Normal Bash waits for completion for up to 60 seconds, then returns pending with a job ID while the same command continues. Continue in the same turn using any available tools. job wait returns the final result immediately on completion, or the current state and recent output after at most another 60 seconds. You decide whether to wait again, use other tools, or finish the turn. Job events update status only; they never start another model turn. No elapsed-time execution limit is imposed. Stop explicitly with bangs job stop JOB_ID. Use job status/logs/result/events for nonblocking snapshots; never relaunch the original command to check it. Wait for an existing job with bangs job wait JOB_ID. For scheduled work, check bangs --help: schedule is available only in an agent session. job start is an optional immediate-detach form for external shell programs. It does not carry a managed bangs bridge. Do not add nohup or & inside job start. App shutdown requests cancellation; jobs are not resumed after restart. Historical running records after a crash are unknown, not successful. Never kill by an old PID.
  start       Start one Bash command as a managed background job and return its job ID without waiting for completion. Normal Bash waits for completion for up to 60 seconds, then returns pending with a job ID while the same command continues. Continue in the same turn using any available tools. job wait returns the final result immediately on completion, or the current state and recent output after at most another 60 seconds. You decide whether to wait again, use other tools, or finish the turn. Job events update status only; they never start another model turn. No elapsed-time execution limit is imposed. Stop explicitly with bangs job stop JOB_ID. Use job status/logs/result/events for nonblocking snapshots; never relaunch the original command to check it. Wait for an existing job with bangs job wait JOB_ID. For scheduled work, check bangs --help: schedule is available only in an agent session. job start is an optional immediate-detach form for external shell programs. It does not carry a managed bangs bridge. Do not add nohup or & inside job start. App shutdown requests cancellation; jobs are not resumed after restart. Historical running records after a crash are unknown, not successful. Never kill by an old PID.
  status      Check a managed background job's state, PID, timing and exit status without waiting. Normal Bash waits for completion for up to 60 seconds, then returns pending with a job ID while the same command continues. Continue in the same turn using any available tools. job wait returns the final result immediately on completion, or the current state and recent output after at most another 60 seconds. You decide whether to wait again, use other tools, or finish the turn. Job events update status only; they never start another model turn. No elapsed-time execution limit is imposed. Stop explicitly with bangs job stop JOB_ID. Use job status/logs/result/events for nonblocking snapshots; never relaunch the original command to check it. Wait for an existing job with bangs job wait JOB_ID. For scheduled work, check bangs --help: schedule is available only in an agent session. job start is an optional immediate-detach form for external shell programs. It does not carry a managed bangs bridge. Do not add nohup or & inside job start. App shutdown requests cancellation; jobs are not resumed after restart. Historical running records after a crash are unknown, not successful. Never kill by an old PID.
  stop        Request termination of a running managed job and its owned subprocesses. Normal Bash waits for completion for up to 60 seconds, then returns pending with a job ID while the same command continues. Continue in the same turn using any available tools. job wait returns the final result immediately on completion, or the current state and recent output after at most another 60 seconds. You decide whether to wait again, use other tools, or finish the turn. Job events update status only; they never start another model turn. No elapsed-time execution limit is imposed. Stop explicitly with bangs job stop JOB_ID. Use job status/logs/result/events for nonblocking snapshots; never relaunch the original command to check it. Wait for an existing job with bangs job wait JOB_ID. For scheduled work, check bangs --help: schedule is available only in an agent session. job start is an optional immediate-detach form for external shell programs. It does not carry a managed bangs bridge. Do not add nohup or & inside job start. App shutdown requests cancellation; jobs are not resumed after restart. Historical running records after a crash are unknown, not successful. Never kill by an old PID.
  wait        Wait up to 60 seconds for an existing job. Return its final result immediately when ready, otherwise return current state and recent output to continue this turn. Normal Bash waits for completion for up to 60 seconds, then returns pending with a job ID while the same command continues. Continue in the same turn using any available tools. job wait returns the final result immediately on completion, or the current state and recent output after at most another 60 seconds. You decide whether to wait again, use other tools, or finish the turn. Job events update status only; they never start another model turn. No elapsed-time execution limit is imposed. Stop explicitly with bangs job stop JOB_ID. Use job status/logs/result/events for nonblocking snapshots; never relaunch the original command to check it. Wait for an existing job with bangs job wait JOB_ID. For scheduled work, check bangs --help: schedule is available only in an agent session. job start is an optional immediate-detach form for external shell programs. It does not carry a managed bangs bridge. Do not add nohup or & inside job start. App shutdown requests cancellation; jobs are not resumed after restart. Historical running records after a crash are unknown, not successful. Never kill by an old PID.
```



## bangs job events



```text
Usage: bangs job events JOB_ID [--json JSON]
Read the latest progress and completion events without waiting or invoking an agent. Normal Bash waits for completion for up to 60 seconds, then returns pending with a job ID while the same command continues. Continue in the same turn using any available tools. job wait returns the final result immediately on completion, or the current state and recent output after at most another 60 seconds. You decide whether to wait again, use other tools, or finish the turn. Job events update status only; they never start another model turn. No elapsed-time execution limit is imposed. Stop explicitly with bangs job stop JOB_ID. Use job status/logs/result/events for nonblocking snapshots; never relaunch the original command to check it. Wait for an existing job with bangs job wait JOB_ID. For scheduled work, check bangs --help: schedule is available only in an agent session. job start is an optional immediate-detach form for external shell programs. It does not carry a managed bangs bridge. Do not add nohup or & inside job start. App shutdown requests cancellation; jobs are not resumed after restart. Historical running records after a crash are unknown, not successful. Never kill by an old PID.
Arguments:
  JOB_ID
Options:
  --id JOB_ID
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs job list



```text
Usage: bangs job list [--offset N] [--cursor JOB_ID] [--limit N] [--json JSON]
List visible jobs newest first. Pass next_cursor to --cursor for older jobs even if new jobs arrive. Sequential --offset pages also resume from the previous page in this conversation. Start at zero to refresh. Normal Bash waits for completion for up to 60 seconds, then returns pending with a job ID while the same command continues. Continue in the same turn using any available tools. job wait returns the final result immediately on completion, or the current state and recent output after at most another 60 seconds. You decide whether to wait again, use other tools, or finish the turn. Job events update status only; they never start another model turn. No elapsed-time execution limit is imposed. Stop explicitly with bangs job stop JOB_ID. Use job status/logs/result/events for nonblocking snapshots; never relaunch the original command to check it. Wait for an existing job with bangs job wait JOB_ID. For scheduled work, check bangs --help: schedule is available only in an agent session. job start is an optional immediate-detach form for external shell programs. It does not carry a managed bangs bridge. Do not add nohup or & inside job start. App shutdown requests cancellation; jobs are not resumed after restart. Historical running records after a crash are unknown, not successful. Never kill by an old PID.
Options:
  --offset N  0..2147483647  Number of visible jobs to skip, or the previous next_offset (default 0).
  --cursor JOB_ID  Previous next_cursor (last visible job ID). Do not combine with --offset.
  --limit N  1..50  Maximum number of jobs on this page (default 50).
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs job logs



```text
Usage: bangs job logs JOB_ID [--lines N] [--json JSON]
Read a bounded snapshot of a background job's accumulated stdout/stderr without following it. Normal Bash waits for completion for up to 60 seconds, then returns pending with a job ID while the same command continues. Continue in the same turn using any available tools. job wait returns the final result immediately on completion, or the current state and recent output after at most another 60 seconds. You decide whether to wait again, use other tools, or finish the turn. Job events update status only; they never start another model turn. No elapsed-time execution limit is imposed. Stop explicitly with bangs job stop JOB_ID. Use job status/logs/result/events for nonblocking snapshots; never relaunch the original command to check it. Wait for an existing job with bangs job wait JOB_ID. For scheduled work, check bangs --help: schedule is available only in an agent session. job start is an optional immediate-detach form for external shell programs. It does not carry a managed bangs bridge. Do not add nohup or & inside job start. App shutdown requests cancellation; jobs are not resumed after restart. Historical running records after a crash are unknown, not successful. Never kill by an old PID.
Arguments:
  JOB_ID
Options:
  --id JOB_ID
  --lines N  1..200  Last N lines, capped at 200 (default 30).
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs job result



```text
Usage: bangs job result JOB_ID [--json JSON]
Read the final stored tool result without rerunning the job; returns pending while it is running. Normal Bash waits for completion for up to 60 seconds, then returns pending with a job ID while the same command continues. Continue in the same turn using any available tools. job wait returns the final result immediately on completion, or the current state and recent output after at most another 60 seconds. You decide whether to wait again, use other tools, or finish the turn. Job events update status only; they never start another model turn. No elapsed-time execution limit is imposed. Stop explicitly with bangs job stop JOB_ID. Use job status/logs/result/events for nonblocking snapshots; never relaunch the original command to check it. Wait for an existing job with bangs job wait JOB_ID. For scheduled work, check bangs --help: schedule is available only in an agent session. job start is an optional immediate-detach form for external shell programs. It does not carry a managed bangs bridge. Do not add nohup or & inside job start. App shutdown requests cancellation; jobs are not resumed after restart. Historical running records after a crash are unknown, not successful. Never kill by an old PID.
Arguments:
  JOB_ID
Options:
  --id JOB_ID
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs job start



```text
Usage: bangs job start COMMAND [--cwd PATH] [--json JSON]
Start one Bash command as a managed background job and return its job ID without waiting for completion. Normal Bash waits for completion for up to 60 seconds, then returns pending with a job ID while the same command continues. Continue in the same turn using any available tools. job wait returns the final result immediately on completion, or the current state and recent output after at most another 60 seconds. You decide whether to wait again, use other tools, or finish the turn. Job events update status only; they never start another model turn. No elapsed-time execution limit is imposed. Stop explicitly with bangs job stop JOB_ID. Use job status/logs/result/events for nonblocking snapshots; never relaunch the original command to check it. Wait for an existing job with bangs job wait JOB_ID. For scheduled work, check bangs --help: schedule is available only in an agent session. job start is an optional immediate-detach form for external shell programs. It does not carry a managed bangs bridge. Do not add nohup or & inside job start. App shutdown requests cancellation; jobs are not resumed after restart. Historical running records after a crash are unknown, not successful. Never kill by an old PID.
Arguments:
  COMMAND  One complete Bash command or script, quoted as a single CLI argument.
Options:
  --command COMMAND  One complete Bash command or script, quoted as a single CLI argument.
  --cwd PATH  Optional working directory. Defaults to the active workspace.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs job status



```text
Usage: bangs job status JOB_ID [--json JSON]
Check a managed background job's state, PID, timing and exit status without waiting. Normal Bash waits for completion for up to 60 seconds, then returns pending with a job ID while the same command continues. Continue in the same turn using any available tools. job wait returns the final result immediately on completion, or the current state and recent output after at most another 60 seconds. You decide whether to wait again, use other tools, or finish the turn. Job events update status only; they never start another model turn. No elapsed-time execution limit is imposed. Stop explicitly with bangs job stop JOB_ID. Use job status/logs/result/events for nonblocking snapshots; never relaunch the original command to check it. Wait for an existing job with bangs job wait JOB_ID. For scheduled work, check bangs --help: schedule is available only in an agent session. job start is an optional immediate-detach form for external shell programs. It does not carry a managed bangs bridge. Do not add nohup or & inside job start. App shutdown requests cancellation; jobs are not resumed after restart. Historical running records after a crash are unknown, not successful. Never kill by an old PID.
Arguments:
  JOB_ID
Options:
  --id JOB_ID
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs job stop



```text
Usage: bangs job stop JOB_ID [--json JSON]
Request termination of a running managed job and its owned subprocesses. Normal Bash waits for completion for up to 60 seconds, then returns pending with a job ID while the same command continues. Continue in the same turn using any available tools. job wait returns the final result immediately on completion, or the current state and recent output after at most another 60 seconds. You decide whether to wait again, use other tools, or finish the turn. Job events update status only; they never start another model turn. No elapsed-time execution limit is imposed. Stop explicitly with bangs job stop JOB_ID. Use job status/logs/result/events for nonblocking snapshots; never relaunch the original command to check it. Wait for an existing job with bangs job wait JOB_ID. For scheduled work, check bangs --help: schedule is available only in an agent session. job start is an optional immediate-detach form for external shell programs. It does not carry a managed bangs bridge. Do not add nohup or & inside job start. App shutdown requests cancellation; jobs are not resumed after restart. Historical running records after a crash are unknown, not successful. Never kill by an old PID.
Arguments:
  JOB_ID
Options:
  --id JOB_ID
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs job wait



```text
Usage: bangs job wait JOB_ID [--json JSON]
Wait up to 60 seconds for an existing job. Return its final result immediately when ready, otherwise return current state and recent output to continue this turn. Normal Bash waits for completion for up to 60 seconds, then returns pending with a job ID while the same command continues. Continue in the same turn using any available tools. job wait returns the final result immediately on completion, or the current state and recent output after at most another 60 seconds. You decide whether to wait again, use other tools, or finish the turn. Job events update status only; they never start another model turn. No elapsed-time execution limit is imposed. Stop explicitly with bangs job stop JOB_ID. Use job status/logs/result/events for nonblocking snapshots; never relaunch the original command to check it. Wait for an existing job with bangs job wait JOB_ID. For scheduled work, check bangs --help: schedule is available only in an agent session. job start is an optional immediate-detach form for external shell programs. It does not carry a managed bangs bridge. Do not add nohup or & inside job start. App shutdown requests cancellation; jobs are not resumed after restart. Historical running records after a crash are unknown, not successful. Never kill by an old PID.
Arguments:
  JOB_ID
Options:
  --id JOB_ID
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```
