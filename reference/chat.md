# chat · Bangstick CLI

[All commands](../docs/en/commands.md) · [한국어](../docs/ko/commands.md)

The blocks below describe syntax. Replace placeholders and check the installed help before running a command.


## bangs chat



```text
Usage: bangs chat <command>
Check status, open, inspect or control the StartMenu chat. Use voice to transcribe and send a WAV, then bangs chat voice-status --request-id ID to verify submission.
Commands:
- `bangs chat act --snapshot-id "SNAPSHOT-ID" --content-hash "CONTENT-HASH" --action-id "ACTION-ID"` — Execute one inspected chat action; sending a message may start inference.
- `bangs chat capture` — Capture only the open agent chat panel, excluding other windows.
- `bangs chat inspect` — Inspect the open chat. Use --offset with next_offset for controls and --text-offset with next_text_offset for text. Use bangs chat open first if closed.
- `bangs chat open` — Open the selected or specified existing StartMenu chat. No message is sent. Inspect after opening.
- `bangs chat status` — Read chat, runs, pending question/approval kinds, active and archived Goals without opening or switching conversations. Use --archive-offset with next_archive_offset for older Goals.
- `bangs chat voice --path "PATH"` — Transcribe a WAV using the selected agent's STT and automatically submit to the open chat. Returns a job ID immediately. Does not enable the microphone loop. Inspect the selected chat first; use voice-status to verify submission.
- `bangs chat voice-status --request-id "REQUEST-ID"` — Read a voice job: running, submitted, or failed. Submitted means chat accepted the transcript, not that its answer has completed. Unknown IDs never resubmit.
```



## bangs chat act



```text
Usage: bangs chat act --snapshot-id SNAPSHOT-ID --content-hash CONTENT-HASH --action-id ACTION-ID [--arguments JSON] [--json JSON]
Execute one inspected chat action; sending a message may start inference.
Options:
  --snapshot-id SNAPSHOT-ID  Exact snapshot_id returned by chat inspect.
  --content-hash CONTENT-HASH  Exact content_hash returned by chat inspect.
  --action-id ACTION-ID  Exact actions[].id returned by chat inspect for this snapshot.
  --arguments JSON  Arguments matching the inspected action schema.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs chat capture



```text
Usage: bangs chat capture [--json JSON]
Capture only the open agent chat panel, excluding other windows.
Options:
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs chat inspect



```text
Usage: bangs chat inspect [--max-chars N] [--query QUERY] [--offset N] [--text-offset N] [--json JSON]
Inspect the open chat. Use --offset with next_offset for controls and --text-offset with next_text_offset for text. Use bangs chat open first if closed.
Options:
  --max-chars N  1000..50000
  --query QUERY  Filter actions by their visible label.
  --offset N  >= 0
  --text-offset N  0..2147483647
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs chat open



```text
Usage: bangs chat open [--agent-id AGENT-ID] [--conversation-id CONVERSATION-ID] [--json JSON]
Open the selected or specified existing StartMenu chat. No message is sent. Inspect after opening.
Options:
  --agent-id AGENT-ID  Existing agent ID. Supply together with --conversation-id.
  --conversation-id CONVERSATION-ID  Existing conversation owned by --agent-id. Omit both IDs for the selected chat.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs chat status



```text
Usage: bangs chat status [--agent-id AGENT-ID] [--conversation-id CONVERSATION-ID] [--archive-offset N] [--json JSON]
Read chat, runs, pending question/approval kinds, active and archived Goals without opening or switching conversations. Use --archive-offset with next_archive_offset for older Goals.
Options:
  --agent-id AGENT-ID  Existing agent ID. Supply together with --conversation-id.
  --conversation-id CONVERSATION-ID  Existing conversation owned by --agent-id. Omit both IDs for the selected chat.
  --archive-offset N  0..2147483647  Read older finished Goals starting at next_archive_offset.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs chat voice



```text
Usage: bangs chat voice --path PATH [--request-id REQUEST-ID] [--json JSON]
Transcribe a WAV using the selected agent's STT and automatically submit to the open chat. Returns a job ID immediately. Does not enable the microphone loop. Inspect the selected chat first; use voice-status to verify submission.
Options:
  --path PATH  Managed /Users path to a PCM16 mono 16 kHz WAV, at most 30 seconds and 2 MiB.
  --request-id REQUEST-ID  Voice job ID. Reuse only for the identical file submission; retained until the shell reloads (up to 64 jobs).
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs chat voice-status



```text
Usage: bangs chat voice-status --request-id REQUEST-ID [--json JSON]
Read a voice job: running, submitted, or failed. Submitted means chat accepted the transcript, not that its answer has completed. Unknown IDs never resubmit.
Options:
  --request-id REQUEST-ID  Voice job ID. Reuse only for the identical file submission; retained until the shell reloads (up to 64 jobs).
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```
