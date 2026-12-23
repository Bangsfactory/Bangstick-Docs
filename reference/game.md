# game · Bangstick CLI

[All commands](../docs/en/commands.md) · [한국어](../docs/ko/commands.md)

The blocks below describe syntax. Replace placeholders and check the installed help before running a command.


## bangs game animation list



```text
Usage: bangs game animation list [--target TARGET] [--id <value>] [--name <value>]
Access: [read]
List AnimationClip names loaded for one GLB object.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --id  string — object UUID
  --name  string — object name
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs game authoring set



```text
Usage: bangs game authoring set [--target TARGET] --enabled
Access: [write]
Show or hide the Scene Tree, Transform Controls and Inspector without stopping the game runtime.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --enabled  boolean; required  (--no-enabled sets false) — true shows authoring UI; false hides it
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs game build



```text
Usage: bangs game build [--target TARGET] [--path <value>] [--output <value>]
Access: [write]
Export a standalone Web game, Windows x64 ZIP or signed Android APK.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --path  string — Game app path; defaults to the currently opened project
  JSON field 'target' (via --json)  string — One-time target override: web, windows or android. Defaults to project settings, then web.
  --output  string — One-time workspace output folder override. Omit to use the project setting.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs game camera focus



```text
Usage: bangs game camera focus [--target TARGET] [--ref <value>] [--id <value>] [--name <value>]
Access: [write]
Focus the Manager Camera on the current or specified Scene selection.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --ref  string — Optional object UUID, id or name
  --id  string — Optional object id
  --name  string — Optional object name
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs game camera info



```text
Usage: bangs game camera info [--target TARGET]
Access: [read]
Read current Game/Manager camera state, navigation mode and gameplay input isolation.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs game camera navigation



```text
Usage: bangs game camera navigation [--target TARGET] --mode <value>
Access: [write]
Set Manager Camera navigation to Orbit or Fly. Fly uses WASD/QE, Shift boost and RMB look.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --mode  string; required — orbit or fly
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs game camera navigation 'MODE'
```



## bangs game camera reset



```text
Usage: bangs game camera reset [--target TARGET]
Access: [write]
Reset the 3D Manager Camera to its default observation position.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs game camera use



```text
Usage: bangs game camera use [--target TARGET] [--camera <value>] [--view <value>]
Access: [write]
Switch the managed viewport between Manager Camera and the project Game Camera.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --camera  string — manager or game
  --view  string — 3d or 2d when using Manager Camera
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs game capabilities



```text
Usage: bangs game capabilities [--target TARGET]
Access: [read]
Read Game Runtime capabilities including shared Three.js/Rapier Runtime Core, project compatibility and asset support.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs game create



```text
Usage: bangs game create [--target TARGET] --path <value> [--name <value>] [--template <value>] [--open]
Access: [write]
Create a standard Bangs Game app scaffold and register it.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --path  string; required — Full project folder path
  --name  string — Project display name
  --template  string — blank, 2d, 3d, 3d-physics or primitive-lab. 3D templates include PBR studio lighting; primitive-lab is a separate cube/sphere/floor sample.
  --open  boolean  (--no-open sets false) — Open after creation; defaults true
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs game create 'PATH'
```



## bangs game export configure



```text
Usage: bangs game export configure [--target TARGET] [--path <value>] [--default-target <value>] [--web-output <value>] [--windows-output <value>] [--windows-zip-name <value>] [--android-output <value>] [--android-apk-name <value>] [--android-application-id <value>] [--android-version-code <integer>]
Access: [write]
Update selected project export settings in .bangstick/export.json.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --path  string — Game project folder or manifest. Defaults to the open project.
  --default-target  string — Default target: windows, web or android.
  --web-output  string — Project-relative Web output folder.
  --windows-output  string — Project-relative Windows output folder.
  --windows-zip-name  string — Windows archive file name, including .zip.
  --android-output  string — Project-relative Android output folder.
  --android-apk-name  string — Android package file name, including .apk.
  --android-application-id  string — Android application ID. An empty value derives the ID from the game project.
  --android-version-code  integer — Android update version code (1 to 2100000000).
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs game export settings



```text
Usage: bangs game export settings [--target TARGET] [--path <value>]
Access: [read]
Read project export settings and their workspace file path.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --path  string — Game project folder or manifest. Defaults to the open project.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs game file open



```text
Usage: bangs game file open [--target TARGET] --path <value>
Access: [read]
Open a project file with the registered Bangs application for its file extension.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --path  string; required — Managed file path to open
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs game file open 'PATH'
```



## bangs game launch mode



```text
Usage: bangs game launch mode [--target TARGET] --mode <value>
Access: [write]
Switch the loaded project between Managed View and Direct Play. Direct Play hides management UI and uses the project Game Camera.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --mode  string; required — managed or play
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs game launch mode 'MODE'
```



## bangs game load



```text
Usage: bangs game load [--target TARGET] --path <value>
Access: [write]
Load a Game app in managed development and inspection mode.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --path  string; required — Game project folder path
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs game load 'PATH'
```



## bangs game physics info



```text
Usage: bangs game physics info [--target TARGET]
Access: [read]
Read Rapier physics status, body count and gravity.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs game physics raycast



```text
Usage: bangs game physics raycast [--target TARGET] --origin <json> --direction <json> [--max-toi <number>]
Access: [read]
Cast a ray through the Rapier world and return the first hit.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --origin  array; required — origin [x,y,z]
  --direction  array; required — direction [x,y,z]
  --max-toi  number — maximum ray distance
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs game play



```text
Usage: bangs game play [--target TARGET] --path <value>
Access: [write]
Run a Game app in play-only mode.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --path  string; required — Game app folder, package.json, or legacy project.json path
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs game play 'PATH'
```



## bangs game project build



```text
Usage: bangs game project build [--target TARGET] [--path <value>] [--output <value>]
Access: [write]
Export a standalone Web game, Windows x64 ZIP or signed Android APK.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --path  string — Game app path; defaults to the currently opened project
  JSON field 'target' (via --json)  string — One-time target override: web, windows or android. Defaults to project settings, then web.
  --output  string — One-time workspace output folder override. Omit to use the project setting.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs game project close



```text
Usage: bangs game project close [--target TARGET]
Access: [write]
Close the current Game app and return to the project launcher.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs game project create



```text
Usage: bangs game project create [--target TARGET] --path <value> [--name <value>] [--template <value>] [--open]
Access: [write]
Create a standard Bangs Game app using package.json + index.html + main.js + assets, validate it and register it in the App Registry.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --path  string; required — Full project folder path
  --name  string — Project display name
  --template  string — blank, 2d, 3d, 3d-physics or primitive-lab. 3D templates include PBR studio lighting; primitive-lab is a separate cube/sphere/floor sample.
  --open  boolean  (--no-open sets false) — Open after creation; defaults true
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs game project create 'PATH'
```



## bangs game project info



```text
Usage: bangs game project info [--target TARGET]
Access: [read]
Read the currently loaded Game app root, manifest format, entry and runtime information.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs game project load



```text
Usage: bangs game project load [--target TARGET] --path <value>
Access: [write]
Open a Game app for managed development and inspection. package.json is preferred; legacy project.json remains compatible.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --path  string; required — Game project folder path
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs game project load 'PATH'
```



## bangs game project play



```text
Usage: bangs game project play [--target TARGET] --path <value>
Access: [write]
Run a Game app directly using its Game Camera.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --path  string; required — Game app folder, package.json, or legacy project.json path
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs game project play 'PATH'
```



## bangs game project reload



```text
Usage: bangs game project reload [--target TARGET]
Access: [write]
Reload the currently opened Game app from its source files.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs game project validate



```text
Usage: bangs game project validate [--target TARGET] [--path <value>] [--syntax]
Access: [read]
Validate Game manifest, entry, assets, renderer, physics, JavaScript imports, shared Core and App Registry compatibility.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --path  string — Game app path; defaults to the currently opened project
  --syntax  boolean  (--no-syntax sets false) — Validate JavaScript module syntax/imports; defaults true
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs game runtime diagnostics



```text
Usage: bangs game runtime diagnostics [--target TARGET]
Access: [read]
Read runtime state plus recent observer events, warnings and errors.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs game runtime info



```text
Usage: bangs game runtime info [--target TARGET]
Access: [read]
Read compact runtime, renderer, physics and object status.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs game runtime logs



```text
Usage: bangs game runtime logs [--target TARGET] [--level <value>] [--source <value>] [--limit <number>]
Access: [read]
Read recent Runtime/Game console, project and error events.

Subcommands:
  clear  [write]  Clear the in-memory Runtime observation event buffer.; bangs game runtime logs clear --help
Run `bangs game runtime logs <command> --help` for subcommand options.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --level  string — Optional info, warn or error filter
  --source  string — Optional event source filter such as project, console, window or runtime
  --limit  number — Maximum recent events; defaults 50
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs game runtime logs clear



```text
Usage: bangs game runtime logs clear [--target TARGET]
Access: [write]
Clear the in-memory Runtime observation event buffer.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs game runtime start



```text
Usage: bangs game runtime start [--target TARGET]
Access: [write]
Resume runtime updates.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs game runtime stop



```text
Usage: bangs game runtime stop [--target TARGET]
Access: [write]
Pause runtime updates while leaving rendering available.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs game scene list



```text
Usage: bangs game scene list [--target TARGET]
Access: [read]
List live game objects in the current runtime scene, excluding Runtime manager cameras and authoring helpers.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs game scene tree



```text
Usage: bangs game scene tree [--target TARGET]
Access: [read]
Read the current Three.js Scene/Object3D hierarchy used by the authoring overlay.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs game script list



```text
Usage: bangs game script list [--target TARGET]
Access: [read]
List behavior modules loaded into the runtime.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs game selection clear



```text
Usage: bangs game selection clear [--target TARGET]
Access: [write]
Clear the current authoring selection.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs game selection get



```text
Usage: bangs game selection get [--target TARGET]
Access: [read]
Read the currently selected Three.js object with transform, geometry, material, physics, animation and userData context.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs game selection set



```text
Usage: bangs game selection set [--target TARGET] [--ref <value>] [--id <value>] [--name <value>] [--focus]
Access: [write]
Select a Three.js object by UUID, Bangs ID or name, optionally focusing the camera.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --ref  string — UUID, Bangs ID or object name
  --id  string — object UUID
  --name  string — object name
  --focus  boolean  (--no-focus sets false) — focus the active camera on the selected object
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs game validate



```text
Usage: bangs game validate [--target TARGET] [--path <value>] [--syntax]
Access: [read]
Validate a Game app manifest, entry, assets and runtime requirements.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --path  string — Game app path; defaults to the currently opened project
  --syntax  boolean  (--no-syntax sets false) — Validate JavaScript module syntax/imports; defaults true
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs game workspace list



```text
Usage: bangs game workspace list [--target TARGET] [--path <value>]
Access: [read]
List files and directories in a Bangs workspace path.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --path  string — workspace path; defaults to Desktop
  --json <object>  Use one JSON object instead of individual function arguments.
```
