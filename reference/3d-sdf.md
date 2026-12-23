# 3d-sdf · Bangstick CLI

[All commands](../docs/en/commands.md) · [한국어](../docs/ko/commands.md)

The blocks below describe syntax. Replace placeholders and check the installed help before running a command.


## bangs 3d sdf appearance get



```text
Usage: bangs 3d sdf appearance get [--target TARGET] --ref <value>
Access: [read]
Inspect deterministic UV0 projection and whether current UVs still match it. Does not read image bytes.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --ref  string; required — SDF mesh id or unique name
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs 3d sdf appearance get 'REF'
```



## bangs 3d sdf appearance set



```text
Usage: bangs 3d sdf appearance set [--target TARGET] --ref <value> [--rule <json>] [--replace-uv] [--clear]
Access: [write]
Register deterministic mesh-local UV0 for safe SDF regeneration. Keeps materials/textures. Manual UV replacement requires explicit replaceUv; rigs and geometry edits stay protected.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --ref  string; required — SDF mesh id or unique name
  --rule  object — Projection: axes xy|xz|yx|yz|zx|zy, scale [u,v], offset [u,v], fitBounds boolean, clamp boolean. UV = coordinate * scale + offset; fitBounds first normalizes selected axes to 0..1.
  --replace-uv  boolean  (--no-replace-uv sets false) — Explicitly replace different manual UV0; default false. Preserve a saved copy first.
  --clear  boolean  (--no-clear sets false) — Detach projection while preserving current UV0. Cannot combine with rule.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs 3d sdf appearance set 'REF'
```



## bangs 3d sdf bake



```text
Usage: bangs 3d sdf bake [--target TARGET] --ref <value>
Access: [write]
Detach the SDF recipe and keep current mesh geometry unchanged for vertex editing, UV and rigging. Save an editable .b3d copy first to retain the recipe.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --ref  string; required — SDF mesh id or unique name
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs 3d sdf bake 'REF'
```



## bangs 3d sdf batch



```text
Usage: bangs 3d sdf batch [--target TARGET] --ref <value> --changes <json> [--voxel-size <number>] [--focus]
Access: [write]
Apply ordered named-part edits to ONE SDF mesh; validate the full recipe then generate once and store one undo step. Failure leaves the previous model unchanged.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --ref  string; required — SDF mesh ID or unique name
  --changes  array; required — 1..96 objects: part plus primitive/operation/enabled/smooth/center/rotation/radius/size/round/a/b; remove:true deletes instead. Unknown keys are rejected.
  --voxel-size  number — Optional sampling edge length for the final generation
  --focus  boolean  (--no-focus sets false) — Focus generated object
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs 3d sdf finish



```text
Usage: bangs 3d sdf finish [--target TARGET] --path <value> [--apply]
Access: [write]
Preview a detached finished .b3d snapshot; apply:true writes a NEW file only. Save the editable source first. Existing outputs/manual work are never overwritten.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --path  string; required — New finished .b3d workspace path; cannot equal source or an existing file
  --apply  boolean  (--no-apply sets false) — Default false reports blockers and data-loss scope. True writes the copy without changing the active source.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs 3d sdf finish 'PATH'
```



## bangs 3d sdf get



```text
Usage: bangs 3d sdf get [--target TARGET] --ref <value>
Access: [read]
Read an SDF source recipe, not its generated vertex arrays. Coordinates are mesh-local; Euler rotation uses XYZ radians.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --ref  string; required — SDF mesh id or unique mesh name
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs 3d sdf get 'REF'
```



## bangs 3d sdf history



```text
Usage: bangs 3d sdf history [--target TARGET]
Access: [read]
Read current-document SDF-only undo/redo counts, next edit label and bounded memory use. Opening/replacing a document clears history.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs 3d sdf list



```text
Usage: bangs 3d sdf list [--target TARGET]
Access: [read]
List editable SDF meshes, part counts, voxelSize and derived-mesh edit status.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs 3d sdf part remove



```text
Usage: bangs 3d sdf part remove [--target TARGET] --ref <value> --part <value>
Access: [write]
Remove one SDF part and regenerate. Invalid or empty resulting recipes are rejected without changing the model.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --ref  string; required — SDF mesh id or unique name
  --part  string; required — Part id to remove
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs 3d sdf part set



```text
Usage: bangs 3d sdf part set [--target TARGET] --ref <value> --part <value> [--primitive <value>] [--operation <value>] [--enabled] [--smooth <number>] [--center <json>] [--rotation <json>] [--radius <number>] [--size <json>] [--round <number>] [--a <json>] [--b <json>] [--voxel-size <number>] [--focus]
Access: [write]
Add or update one named SDF part and regenerate. Geometry is mesh-local; increasing smooth rounds boolean transitions. Unspecified existing fields are retained.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --ref  string; required — SDF mesh id or unique name
  --part  string; required — Part id; new id appends a primitive
  --primitive  string — sphere|box|capsule
  --operation  string — union|subtract|intersect
  --enabled  boolean  (--no-enabled sets false) — Enable or disable this part
  --smooth  number — Smooth boolean blend distance, default 0
  --center  array — Mesh-local translation [x,y,z]
  --rotation  array — Euler XYZ rotation in radians
  --radius  number — Sphere or capsule radius
  --size  array — Box full dimensions [x,y,z]
  --round  number — Box corner radius; at most half smallest size
  --a  array — Capsule local segment start
  --b  array — Capsule local segment end
  --voxel-size  number — Optional new sampling edge length
  --focus  boolean  (--no-focus sets false) — Focus resulting object
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs 3d sdf redo



```text
Usage: bangs 3d sdf redo [--target TARGET]
Access: [write]
Redo one previously undone SDF edit. New edits clear redo. History is session-only and conflict-checked.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs 3d sdf remesh



```text
Usage: bangs 3d sdf remesh [--target TARGET] --ref <value> [--voxel-size <number>] [--focus]
Access: [write]
Regenerate an SDF mesh from its saved recipe, optionally changing voxelSize. Rejects overwriting manual mesh, UV, skin or modifier edits.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --ref  string; required — SDF mesh id or unique name
  --voxel-size  number — Sampling edge length; smaller is finer
  --focus  boolean  (--no-focus sets false) — Focus resulting object
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs 3d sdf remesh 'REF'
```



## bangs 3d sdf set



```text
Usage: bangs 3d sdf set [--target TARGET] [--ref <value>] [--path <value>] [--version <number>] [--name <value>] [--voxel-size <number>] [--parts <json>] [--focus]
Access: [write]
Create an SDF mesh, or replace one SDF recipe with --ref. Use a recipe file path OR inline parts. Worker meshing is atomic; normal model save retains source in .b3d.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --ref  string — Existing SDF mesh id; omit to add a new mesh without replacing the document
  --path  string — JSON recipe file: version, name, voxelSize, parts; not executable code
  --version  number — Recipe version, currently 1
  --name  string — SDF mesh name
  --voxel-size  number — Sampling edge length in mesh units, default 0.08; smaller increases detail and cost
  --parts  array — Ordered objects with id, primitive sphere|box|capsule, operation union|subtract|intersect, smooth >= 0, center, rotation XYZ radians. Sphere: radius. Box: size XYZ, round. Capsule: radius, local endpoints a/b. First enabled part must be union.
  --focus  boolean  (--no-focus sets false) — Focus camera on generated object
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs 3d sdf undo



```text
Usage: bangs 3d sdf undo [--target TARGET]
Access: [write]
Undo one SDF set/part/batch/remesh/appearance/bake edit in this open session. Conflicting manual mesh, object references or rig work is rejected, not overwritten. At most 16 steps / 64 MiB.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```
