# 3d-animation · Bangstick CLI

[All commands](../docs/en/commands.md) · [한국어](../docs/ko/commands.md)

The blocks below describe syntax. Replace placeholders and check the installed help before running a command.


## bangs 3d animation create



```text
Usage: bangs 3d animation create [--target TARGET] [--name <value>] [--duration <number>] [--tracks <json>]
Access: [write]
Create an animation clip from direct Object/Bone transform tracks.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --name  string — name
  --duration  number — duration
  --tracks  array — tracks
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs 3d animation duplicate



```text
Usage: bangs 3d animation duplicate [--target TARGET] --ref <value> [--name <value>]
Access: [write]
Duplicate an animation clip with new track IDs.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --ref  string; required — animation id or name
  --name  string — name
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs 3d animation duplicate 'REF'
```



## bangs 3d animation get



```text
Usage: bangs 3d animation get [--target TARGET] --ref <value>
Access: [read]
Read one complete animation clip and all tracks/keys.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --ref  string; required — animation id or name
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs 3d animation get 'REF'
```



## bangs 3d animation list



```text
Usage: bangs 3d animation list [--target TARGET]
Access: [read]
List animation clips, durations and track counts.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs 3d animation patch



```text
Usage: bangs 3d animation patch [--target TARGET] --ref <value> [--name <value>] [--duration <number>] [--tracks <json>] [--remove-tracks <json>]
Access: [write]
Upsert or remove animation tracks without rewriting the whole clip.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --ref  string; required — animation id or current name
  --name  string — name
  --duration  number — duration
  --tracks  array — tracks
  --remove-tracks  array — removeTracks
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs 3d animation patch 'REF'
```



## bangs 3d animation pause



```text
Usage: bangs 3d animation pause [--target TARGET]
Access: [write]
Pause the active animation preview.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs 3d animation play



```text
Usage: bangs 3d animation play [--target TARGET] --ref <value> [--loop] [--speed <number>] [--time <number>]
Access: [write]
Play an animation preview through the runtime mixer.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --ref  string; required — animation id or name
  --loop  boolean  (--no-loop sets false) — loop
  --speed  number — speed
  --time  number — time
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs 3d animation play 'REF'
```



## bangs 3d animation remove



```text
Usage: bangs 3d animation remove [--target TARGET] --ref <value>
Access: [write]
Remove an animation clip.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --ref  string; required — animation id or name
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs 3d animation remove 'REF'
```



## bangs 3d animation rename



```text
Usage: bangs 3d animation rename [--target TARGET] --ref <value> --name <value>
Access: [write]
Rename an animation clip.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --ref  string; required — animation id or current name
  --name  string; required — new clip name
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs 3d animation resume



```text
Usage: bangs 3d animation resume [--target TARGET]
Access: [write]
Resume the active animation preview.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs 3d animation retarget



```text
Usage: bangs 3d animation retarget [--target TARGET] --ref <value> --source-skeleton <value> --target-skeleton <value> [--name <value>] [--map <json>] [--hip <value>] [--fps <number>] [--scale <number>] [--hip-influence <json>] [--preserve-bone-positions] [--use-first-frame-position] [--auto-map] [--min-score <number>]
Access: [write]
Retarget an animation between ModelData skeletons with embedded Three.js SkeletonUtils. Automatically maps common humanoid naming schemes; explicit map overrides automatic matches.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --ref  string; required — source animation id or name
  --source-skeleton  string; required — source skeleton id or name
  --target-skeleton  string; required — target skeleton id or name
  --name  string — new animation name
  --map  object — target bone name -> source bone name mapping
  --hip  string — hip bone name; default hip
  --fps  number — retarget sampling rate; default 30
  --scale  number — hip translation scale
  --hip-influence  array — hip translation axis influence [x,y,z]
  --preserve-bone-positions  boolean  (--no-preserve-bone-positions sets false) — preserve target local bone positions; default true
  --use-first-frame-position  boolean  (--no-use-first-frame-position sets false) — subtract first retargeted hip position
  --auto-map  boolean  (--no-auto-map sets false) — automatically map differently named bones; default true
  --min-score  number — auto-map minimum candidate score; default 40
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs 3d animation sample



```text
Usage: bangs 3d animation sample [--target TARGET] --ref <value> --time <number>
Access: [write]
Evaluate an animation at an exact time and return animated Object/Bone transforms.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --ref  string; required — animation id or name
  --time  number; required — sample time in seconds
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs 3d animation set



```text
Usage: bangs 3d animation set [--target TARGET] --ref <value> [--name <value>] [--duration <number>] [--tracks <json>]
Access: [write]
Replace animation name, duration or complete track data.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --ref  string; required — animation id or current name
  --name  string — name
  --duration  number — duration
  --tracks  array — tracks
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs 3d animation set 'REF'
```



## bangs 3d animation state



```text
Usage: bangs 3d animation state [--target TARGET]
Access: [read]
Read active animation preview state.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs 3d animation stop



```text
Usage: bangs 3d animation stop [--target TARGET]
Access: [write]
Stop animation preview and restore ModelData rest/bind transforms.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```
