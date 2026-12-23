# notify · Bangstick CLI

[All commands](../docs/en/commands.md) · [한국어](../docs/ko/commands.md)

The blocks below describe syntax. Replace placeholders and check the installed help before running a command.


## bangs notify



```text
Usage: bangs notify TEXT [--type TYPE] [--voice] [--model MODEL] [--savepath SAVEPATH] [--json JSON]
       bangs notify <command>
Queue a desktop notification and return job_id immediately. Speech generation/playback or --savepath WAV saving runs in the background. After acceptance, continue the task without waiting or routinely polling status. Acceptance confirms submission, not playback completion. --no-voice uses a type-specific chime. Uses the agent's speech selection or automatic registered resources. A failed sound may leave the text displayed. App exit stops pending jobs. Does not create schedules.
Commands:
  model       List registered local/API speech output models, stable selection IDs and availability. Does not synthesize audio.
  status      Optional diagnostic: read a notification job's status and final result when requested or investigating an error. Not required after sending. Never replays it. Records last up to one hour, at most 128 jobs, in the current app session; restarting the app clears them.
Arguments:
  TEXT (or --text TEXT)  Literal notification text. Use --text to say reserved words model or status.
Options:
  --type TYPE  normal|warning|error  Notification type; defaults to normal.
  --voice  Defaults to true. Use --no-voice for a short type-specific sound instead of TTS. False cannot combine with --model or --savepath.
  --model MODEL  Registered TTS model ID from bangs notify model. Ambiguous names are rejected; explicit choices never fall back.
  --savepath SAVEPATH  Save speech as a new WAV only; no notification or playback. Managed /Users or ~/Desktop path; parent folder must exist. Never overwrites.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs notify model



```text
Usage: bangs notify model [--json JSON]
List registered local/API speech output models, stable selection IDs and availability. Does not synthesize audio.
Options:
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs notify status



```text
Usage: bangs notify status JOB-ID [--json JSON]
Optional diagnostic: read a notification job's status and final result when requested or investigating an error. Not required after sending. Never replays it. Records last up to one hour, at most 128 jobs, in the current app session; restarting the app clears them.
Arguments:
  JOB-ID (or --job-id JOB-ID)  Exact job_id returned by bangs notify. Reads status without replaying the notification.
Options:
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```
