# Game

Open a game project folder. Check the package manifest and entry files, validate the project, then play it and read the runtime log. Use build when the export settings are ready.

> Validate my project and explain the first error before changing files.

## Find it

Workspace · `game` · `0.13.0`

Check the installed app and its available functions.

```bash
bangs game --help
bangs open 'game'
```



## Try a workflow

[Diagnose a game project before a build](../guides/game.md)

## Related shell tools

[`bangs app`](../shell/app.md) · [`bangs read`](../shell/read.md)

## Command reference · 40



### game animation


| Command | Access | Purpose |
| --- | --- | --- |
| [`game animation list`](../../../reference/game.md#bangs-game-animation-list) | read | List AnimationClip names loaded for one GLB object. |



### game authoring


| Command | Access | Purpose |
| --- | --- | --- |
| [`game authoring set`](../../../reference/game.md#bangs-game-authoring-set) | write | Show or hide the Scene Tree, Transform Controls and Inspector without stopping the game runtime. |



### game build


| Command | Access | Purpose |
| --- | --- | --- |
| [`game build`](../../../reference/game.md#bangs-game-build) | write | Export a standalone Web game, Windows x64 ZIP or signed Android APK. |



### game camera


| Command | Access | Purpose |
| --- | --- | --- |
| [`game camera focus`](../../../reference/game.md#bangs-game-camera-focus) | write | Focus the Manager Camera on the current or specified Scene selection. |
| [`game camera info`](../../../reference/game.md#bangs-game-camera-info) | read | Read current Game/Manager camera state, navigation mode and gameplay input isolation. |
| [`game camera navigation`](../../../reference/game.md#bangs-game-camera-navigation) | write | Set Manager Camera navigation to Orbit or Fly. Fly uses WASD/QE, Shift boost and RMB look. |
| [`game camera reset`](../../../reference/game.md#bangs-game-camera-reset) | write | Reset the 3D Manager Camera to its default observation position. |
| [`game camera use`](../../../reference/game.md#bangs-game-camera-use) | write | Switch the managed viewport between Manager Camera and the project Game Camera. |



### game capabilities


| Command | Access | Purpose |
| --- | --- | --- |
| [`game capabilities`](../../../reference/game.md#bangs-game-capabilities) | read | Read Game Runtime capabilities including shared Three.js/Rapier Runtime Core, project compatibility and asset support. |



### game create


| Command | Access | Purpose |
| --- | --- | --- |
| [`game create`](../../../reference/game.md#bangs-game-create) | write | Create a standard Bangs Game app scaffold and register it. |



### game export


| Command | Access | Purpose |
| --- | --- | --- |
| [`game export configure`](../../../reference/game.md#bangs-game-export-configure) | write | Update selected project export settings in .bangstick/export.json. |
| [`game export settings`](../../../reference/game.md#bangs-game-export-settings) | read | Read project export settings and their workspace file path. |



### game file


| Command | Access | Purpose |
| --- | --- | --- |
| [`game file open`](../../../reference/game.md#bangs-game-file-open) | read | Open a project file with the registered Bangs application for its file extension. |



### game launch


| Command | Access | Purpose |
| --- | --- | --- |
| [`game launch mode`](../../../reference/game.md#bangs-game-launch-mode) | write | Switch the loaded project between Managed View and Direct Play. Direct Play hides management UI and uses the project Game Camera. |



### game load


| Command | Access | Purpose |
| --- | --- | --- |
| [`game load`](../../../reference/game.md#bangs-game-load) | write | Load a Game app in managed development and inspection mode. |



### game physics


| Command | Access | Purpose |
| --- | --- | --- |
| [`game physics info`](../../../reference/game.md#bangs-game-physics-info) | read | Read Rapier physics status, body count and gravity. |
| [`game physics raycast`](../../../reference/game.md#bangs-game-physics-raycast) | read | Cast a ray through the Rapier world and return the first hit. |



### game play


| Command | Access | Purpose |
| --- | --- | --- |
| [`game play`](../../../reference/game.md#bangs-game-play) | write | Run a Game app in play-only mode. |



### game project


| Command | Access | Purpose |
| --- | --- | --- |
| [`game project build`](../../../reference/game.md#bangs-game-project-build) | write | Export a standalone Web game, Windows x64 ZIP or signed Android APK. |
| [`game project close`](../../../reference/game.md#bangs-game-project-close) | write | Close the current Game app and return to the project launcher. |
| [`game project create`](../../../reference/game.md#bangs-game-project-create) | write | Create a standard Bangs Game app using package.json + index.html + main.js + assets, validate it and register it in the App… |
| [`game project info`](../../../reference/game.md#bangs-game-project-info) | read | Read the currently loaded Game app root, manifest format, entry and runtime information. |
| [`game project load`](../../../reference/game.md#bangs-game-project-load) | write | Open a Game app for managed development and inspection. package.json is preferred; legacy project.json remains compatible. |
| [`game project play`](../../../reference/game.md#bangs-game-project-play) | write | Run a Game app directly using its Game Camera. |
| [`game project reload`](../../../reference/game.md#bangs-game-project-reload) | write | Reload the currently opened Game app from its source files. |
| [`game project validate`](../../../reference/game.md#bangs-game-project-validate) | read | Validate Game manifest, entry, assets, renderer, physics, JavaScript imports, shared Core and App Registry compatibility. |



### game runtime


| Command | Access | Purpose |
| --- | --- | --- |
| [`game runtime diagnostics`](../../../reference/game.md#bangs-game-runtime-diagnostics) | read | Read runtime state plus recent observer events, warnings and errors. |
| [`game runtime info`](../../../reference/game.md#bangs-game-runtime-info) | read | Read compact runtime, renderer, physics and object status. |
| [`game runtime logs`](../../../reference/game.md#bangs-game-runtime-logs) | read | Read recent Runtime/Game console, project and error events. |
| [`game runtime logs clear`](../../../reference/game.md#bangs-game-runtime-logs-clear) | write | Clear the in-memory Runtime observation event buffer. |
| [`game runtime start`](../../../reference/game.md#bangs-game-runtime-start) | write | Resume runtime updates. |
| [`game runtime stop`](../../../reference/game.md#bangs-game-runtime-stop) | write | Pause runtime updates while leaving rendering available. |



### game scene


| Command | Access | Purpose |
| --- | --- | --- |
| [`game scene list`](../../../reference/game.md#bangs-game-scene-list) | read | List live game objects in the current runtime scene, excluding Runtime manager cameras and authoring helpers. |
| [`game scene tree`](../../../reference/game.md#bangs-game-scene-tree) | read | Read the current Three.js Scene/Object3D hierarchy used by the authoring overlay. |



### game script


| Command | Access | Purpose |
| --- | --- | --- |
| [`game script list`](../../../reference/game.md#bangs-game-script-list) | read | List behavior modules loaded into the runtime. |



### game selection


| Command | Access | Purpose |
| --- | --- | --- |
| [`game selection clear`](../../../reference/game.md#bangs-game-selection-clear) | write | Clear the current authoring selection. |
| [`game selection get`](../../../reference/game.md#bangs-game-selection-get) | read | Read the currently selected Three.js object with transform, geometry, material, physics, animation and userData context. |
| [`game selection set`](../../../reference/game.md#bangs-game-selection-set) | write | Select a Three.js object by UUID, Bangs ID or name, optionally focusing the camera. |



### game validate


| Command | Access | Purpose |
| --- | --- | --- |
| [`game validate`](../../../reference/game.md#bangs-game-validate) | read | Validate a Game app manifest, entry, assets and runtime requirements. |



### game workspace


| Command | Access | Purpose |
| --- | --- | --- |
| [`game workspace list`](../../../reference/game.md#bangs-game-workspace-list) | read | List files and directories in a Bangs workspace path. |
