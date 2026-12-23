# 3d-shape · Bangstick CLI

[All commands](../docs/en/commands.md) · [한국어](../docs/ko/commands.md)

The blocks below describe syntax. Replace placeholders and check the installed help before running a command.


## bangs 3d shape compile



```text
Usage: bangs 3d shape compile [--target TARGET]
Access: [write]
Compile the current ShapeModel into validated ModelData and rebuild the viewport.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs 3d shape get



```text
Usage: bangs 3d shape get [--target TARGET]
Access: [read]
Read the complete current ShapeModel authoring data.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs 3d shape hinge apply



```text
Usage: bangs 3d shape hinge apply [--target TARGET] --fixed-part <value> --moving-part <value> --pivot <json> --axis <json> --reference-degrees <number> --min-degrees <number> --max-degrees <number> [--control <value>] [--minimum-clearance <number>]
Access: [write]
Apply a reviewed rigid hinge to two mesh objects. Preserve the reference pose and compile a one-second animation over the specified angle range.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --fixed-part  string; required — unique name or ID of the fixed mesh object
  --moving-part  string; required — unique name or ID of the moving mesh object
  --pivot  array; required — pivot position [x,y,z] in the moving object's parent coordinates
  --axis  array; required — positive rotation axis [x,y,z] in the moving object's parent coordinates
  --reference-degrees  number; required — angle in degrees of the current model pose
  --min-degrees  number; required — lower angle limit in degrees
  --max-degrees  number; required — upper angle limit in degrees
  --control  string — control name used in the animation clip, defaults to open
  --minimum-clearance  number — required clearance for the sweep in model units
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs 3d shape hinge check



```text
Usage: bangs 3d shape hinge check [--target TARGET]
Access: [read]
Sweep the active rigid hinge at one-degree intervals and report mesh intersections, surface clearance and rotation error without changing the preview pose.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs 3d shape hinge estimate



```text
Usage: bangs 3d shape hinge estimate [--target TARGET] --fixed-part <value> --moving-part <value>
Access: [read]
Estimate a rigid hinge from two separate visible mesh objects in a partly open pose. Report the candidate pivot and axis in the moving object's parent coordinates, the reference angle, and the evidence for the estimate.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --fixed-part  string; required — unique name or ID of the fixed mesh object
  --moving-part  string; required — unique name or ID of the moving mesh object
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs 3d shape patch



```text
Usage: bangs 3d shape patch [--target TARGET] --path <value> [--compile]
Access: [write]
Preferred iterative path for reference/image-driven edits. Apply a small name-based ShapeModel patch and optionally compile once.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --path  string; required — Shape patch JSON workspace path
  --compile  boolean  (--no-compile sets false) — compile once after patch
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs 3d shape patch 'PATH'
```



## bangs 3d shape save



```text
Usage: bangs 3d shape save [--target TARGET] [--path <value>]
Access: [write]
Save the current ShapeModel authoring data to workspace.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --path  string — output ShapeModel JSON path
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs 3d shape set



```text
Usage: bangs 3d shape set [--target TARGET] --path <value> [--compile]
Access: [write]
Preferred high-level path for reference/image-driven geometry. Load ShapeModel JSON and optionally compile it to ModelData.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --path  string; required — ShapeModel JSON workspace path
  --compile  boolean  (--no-compile sets false) — compile immediately after loading
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs 3d shape set 'PATH'
```
