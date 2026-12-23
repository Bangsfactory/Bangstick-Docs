# Game

게임 프로젝트 폴더를 열고 패키지와 진입 파일을 확인하세요. 프로젝트를 검증한 뒤 실행 로그를 확인하고 내보내기 설정이 준비되면 빌드하세요.

> 프로젝트를 검증하고 파일을 바꾸기 전에 첫 번째 오류를 설명해 줘.

## 앱 찾기

작업 공간 · `game` · `0.13.0`

설치된 앱과 현재 지원하는 명령을 확인하세요.

```bash
bangs game --help
bangs open 'game'
```



## 작업 따라 하기

[게임 빌드 전 프로젝트 진단](../guides/game.md)

## 관련 공통 명령

[`bangs app`](../shell/app.md) · [`bangs read`](../shell/read.md)

## 명령어 상세 · 40



### game animation


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`game animation list`](../../../reference/game.md#bangs-game-animation-list) | 읽기 | List AnimationClip names loaded for one GLB object. |



### game authoring


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`game authoring set`](../../../reference/game.md#bangs-game-authoring-set) | 변경 | Show or hide the Scene Tree, Transform Controls and Inspector without stopping the game runtime. |



### game build


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`game build`](../../../reference/game.md#bangs-game-build) | 변경 | Export a standalone Web game, Windows x64 ZIP or signed Android APK. |



### game camera


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`game camera focus`](../../../reference/game.md#bangs-game-camera-focus) | 변경 | Focus the Manager Camera on the current or specified Scene selection. |
| [`game camera info`](../../../reference/game.md#bangs-game-camera-info) | 읽기 | Read current Game/Manager camera state, navigation mode and gameplay input isolation. |
| [`game camera navigation`](../../../reference/game.md#bangs-game-camera-navigation) | 변경 | Set Manager Camera navigation to Orbit or Fly. Fly uses WASD/QE, Shift boost and RMB look. |
| [`game camera reset`](../../../reference/game.md#bangs-game-camera-reset) | 변경 | Reset the 3D Manager Camera to its default observation position. |
| [`game camera use`](../../../reference/game.md#bangs-game-camera-use) | 변경 | Switch the managed viewport between Manager Camera and the project Game Camera. |



### game capabilities


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`game capabilities`](../../../reference/game.md#bangs-game-capabilities) | 읽기 | Read Game Runtime capabilities including shared Three.js/Rapier Runtime Core, project compatibility and asset support. |



### game create


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`game create`](../../../reference/game.md#bangs-game-create) | 변경 | Create a standard Bangs Game app scaffold and register it. |



### game export


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`game export configure`](../../../reference/game.md#bangs-game-export-configure) | 변경 | Update selected project export settings in .bangstick/export.json. |
| [`game export settings`](../../../reference/game.md#bangs-game-export-settings) | 읽기 | Read project export settings and their workspace file path. |



### game file


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`game file open`](../../../reference/game.md#bangs-game-file-open) | 읽기 | Open a project file with the registered Bangs application for its file extension. |



### game launch


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`game launch mode`](../../../reference/game.md#bangs-game-launch-mode) | 변경 | Switch the loaded project between Managed View and Direct Play. Direct Play hides management UI and uses the project Game Camera. |



### game load


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`game load`](../../../reference/game.md#bangs-game-load) | 변경 | Load a Game app in managed development and inspection mode. |



### game physics


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`game physics info`](../../../reference/game.md#bangs-game-physics-info) | 읽기 | Read Rapier physics status, body count and gravity. |
| [`game physics raycast`](../../../reference/game.md#bangs-game-physics-raycast) | 읽기 | Cast a ray through the Rapier world and return the first hit. |



### game play


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`game play`](../../../reference/game.md#bangs-game-play) | 변경 | Run a Game app in play-only mode. |



### game project


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`game project build`](../../../reference/game.md#bangs-game-project-build) | 변경 | Export a standalone Web game, Windows x64 ZIP or signed Android APK. |
| [`game project close`](../../../reference/game.md#bangs-game-project-close) | 변경 | Close the current Game app and return to the project launcher. |
| [`game project create`](../../../reference/game.md#bangs-game-project-create) | 변경 | Create a standard Bangs Game app using package.json + index.html + main.js + assets, validate it and register it in the App… |
| [`game project info`](../../../reference/game.md#bangs-game-project-info) | 읽기 | Read the currently loaded Game app root, manifest format, entry and runtime information. |
| [`game project load`](../../../reference/game.md#bangs-game-project-load) | 변경 | Open a Game app for managed development and inspection. package.json is preferred; legacy project.json remains compatible. |
| [`game project play`](../../../reference/game.md#bangs-game-project-play) | 변경 | Run a Game app directly using its Game Camera. |
| [`game project reload`](../../../reference/game.md#bangs-game-project-reload) | 변경 | Reload the currently opened Game app from its source files. |
| [`game project validate`](../../../reference/game.md#bangs-game-project-validate) | 읽기 | Validate Game manifest, entry, assets, renderer, physics, JavaScript imports, shared Core and App Registry compatibility. |



### game runtime


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`game runtime diagnostics`](../../../reference/game.md#bangs-game-runtime-diagnostics) | 읽기 | Read runtime state plus recent observer events, warnings and errors. |
| [`game runtime info`](../../../reference/game.md#bangs-game-runtime-info) | 읽기 | Read compact runtime, renderer, physics and object status. |
| [`game runtime logs`](../../../reference/game.md#bangs-game-runtime-logs) | 읽기 | Read recent Runtime/Game console, project and error events. |
| [`game runtime logs clear`](../../../reference/game.md#bangs-game-runtime-logs-clear) | 변경 | Clear the in-memory Runtime observation event buffer. |
| [`game runtime start`](../../../reference/game.md#bangs-game-runtime-start) | 변경 | Resume runtime updates. |
| [`game runtime stop`](../../../reference/game.md#bangs-game-runtime-stop) | 변경 | Pause runtime updates while leaving rendering available. |



### game scene


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`game scene list`](../../../reference/game.md#bangs-game-scene-list) | 읽기 | List live game objects in the current runtime scene, excluding Runtime manager cameras and authoring helpers. |
| [`game scene tree`](../../../reference/game.md#bangs-game-scene-tree) | 읽기 | Read the current Three.js Scene/Object3D hierarchy used by the authoring overlay. |



### game script


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`game script list`](../../../reference/game.md#bangs-game-script-list) | 읽기 | List behavior modules loaded into the runtime. |



### game selection


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`game selection clear`](../../../reference/game.md#bangs-game-selection-clear) | 변경 | Clear the current authoring selection. |
| [`game selection get`](../../../reference/game.md#bangs-game-selection-get) | 읽기 | Read the currently selected Three.js object with transform, geometry, material, physics, animation and userData context. |
| [`game selection set`](../../../reference/game.md#bangs-game-selection-set) | 변경 | Select a Three.js object by UUID, Bangs ID or name, optionally focusing the camera. |



### game validate


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`game validate`](../../../reference/game.md#bangs-game-validate) | 읽기 | Validate a Game app manifest, entry, assets and runtime requirements. |



### game workspace


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`game workspace list`](../../../reference/game.md#bangs-game-workspace-list) | 읽기 | List files and directories in a Bangs workspace path. |
