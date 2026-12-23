# 3d-mesh · Bangstick CLI

[All commands](../docs/en/commands.md) · [한국어](../docs/ko/commands.md)

The blocks below describe syntax. Replace placeholders and check the installed help before running a command.


## bangs 3d mesh boolean



```text
Usage: bangs 3d mesh boolean [--target TARGET] --ref <value> --other <value> [--operation <value>] [--replace] [--name <value>] [--create-object]
Access: [write]
Perform robust solid union/subtract/intersect with embedded Manifold WASM. Current path is geometry-only.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --ref  string; required — first mesh id or name
  --other  string; required — second mesh id or name
  --operation  string — union, subtract, or intersect
  --replace  boolean  (--no-replace sets false) — replace first mesh instead of creating a new mesh
  --name  string — result mesh name
  --create-object  boolean  (--no-create-object sets false) — create a scene object for a new result mesh
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs 3d mesh bvh info



```text
Usage: bangs 3d mesh bvh info [--target TARGET] --ref <value> [--max-leaf-tris <number>]
Access: [read]
Build a three-mesh-bvh acceleration structure for the mesh and report memory/bounds.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --ref  string; required — mesh id or name
  --max-leaf-tris  number — maximum triangles per BVH leaf
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs 3d mesh bvh info 'REF'
```



## bangs 3d mesh compact



```text
Usage: bangs 3d mesh compact [--target TARGET] --ref <value> [--apply]
Access: [write]
Preview unused-vertex removal; apply:true atomically remaps positions, normals, UV0..3 and skin weights. Faces are unchanged. SDF, regions, modifiers and simulations are blocked.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --ref  string; required — Mesh ID or unique name
  --apply  boolean  (--no-apply sets false) — False previews counts; true applies compacted buffers without overwriting any file
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs 3d mesh compact 'REF'
```



## bangs 3d mesh create



```text
Usage: bangs 3d mesh create [--target TARGET] [--name <value>] [--primitive <value>] [--size <number>] [--radius <number>] [--width <number>] [--height <number>] [--positions <json>] [--indices <json>] [--normals <json>] [--uvs <json>] [--material-slots <json>] [--uv-sets <json>]
Access: [write]
Create a mesh from bulk positions/indices or a primitive. Use --json for array data. Returns compact mutation metadata; explicit get commands return full buffers when required.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --name  string — name
  --primitive  string — primitive
  --size  number — size
  --radius  number — radius
  --width  number — width
  --height  number — height
  --positions  array — positions
  --indices  array — indices
  --normals  array — normals
  --uvs  array — uvs
  --material-slots  array — materialSlots
  --uv-sets  array — additional UV sets [UV1, UV2, UV3], each flattened [u,v,...]
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs 3d mesh deform



```text
Usage: bangs 3d mesh deform [--target TARGET] --ref <value> --operation <value> [--vertices <json>] [--all] [--translate <json>] [--scale <json>] [--rotation <json>] [--amount <number>] [--pivot <json>] [--axis <value>] [--value <number>] [--strength <number>] [--radians]
Access: [write]
Deterministically deform the current/raw vertex selection without rewriting the entire mesh.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --ref  string; required — mesh id or name
  --operation  string; required — translate, scale, rotate, inflate, or flatten
  --vertices  array — optional explicit vertex indices instead of current selection
  --all  boolean  (--no-all sets false) — apply to all vertices
  --translate  array — translate delta [x,y,z]
  --scale  array — scale [x,y,z] around pivot
  --rotation  array — XYZ rotation; degrees unless --radians true
  --amount  number — inflate distance
  --pivot  array — pivot [x,y,z]; defaults selected centroid
  --axis  string — flatten axis x/y/z
  --value  number — flatten target coordinate
  --strength  number — flatten strength 0..1
  --radians  boolean  (--no-radians sets false) — rotation values are radians; otherwise degrees
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs 3d mesh edge bevel



```text
Usage: bangs 3d mesh edge bevel [--target TARGET] --ref <value> [--edges <json>] [--offset <number>] [--segments <number>] [--mark-sharp]
Access: [write]
Bevel selected edges with vendored MIT @vgpu/render/edit half-edge operator. Topology-changing path for unskinned meshes.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --ref  string; required — mesh id or name
  --edges  array — explicit edit-topology edge indices; otherwise current edge selection
  --offset  number — bevel offset ratio 0..0.49; default 0.08
  --segments  number — requested segments; vendored v1 bevel currently clamps to one segment
  --mark-sharp  boolean  (--no-mark-sharp sets false) — mark bevel strip rim edges sharp; default true
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs 3d mesh edge bevel 'REF'
```



## bangs 3d mesh edge clear



```text
Usage: bangs 3d mesh edge clear [--target TARGET]
Access: [write]
Clear the current welded edit-topology edge selection.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs 3d mesh edge list



```text
Usage: bangs 3d mesh edge list [--target TARGET] --ref <value> [--filter <value>] [--min-length <number>] [--max-length <number>]
Access: [read]
List welded edit-topology edges with endpoints, incident faces, length, boundary and sharp flags.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --ref  string; required — mesh id or name
  --filter  string — all, boundary, sharp, or interior
  --min-length  number — minimum edge length
  --max-length  number — maximum edge length
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs 3d mesh edge list 'REF'
```



## bangs 3d mesh edge select



```text
Usage: bangs 3d mesh edge select [--target TARGET] --ref <value> [--edges <json>] [--filter <value>] [--min-length <number>] [--max-length <number>] [--include-indices]
Access: [write]
Select welded edit-topology edges explicitly or by filter for subsequent local topology operations.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --ref  string; required — mesh id or name
  --edges  array — explicit edge indices
  --filter  string — all, boundary, sharp, or interior
  --min-length  number — minimum edge length
  --max-length  number — maximum edge length
  --include-indices  boolean  (--no-include-indices sets false) — return selected edge indices; default true
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs 3d mesh edge select 'REF'
```



## bangs 3d mesh evaluate reference



```text
Usage: bangs 3d mesh evaluate reference [--target TARGET] --ref <value> [--front <value>] [--side <value>] [--threequarter <value>] [--references <json>] [--sample-vs <json>] [--resolution <number>] [--padding <number>] [--threshold <number>]
Access: [read]
Project raw mesh triangles into front/side/threequarter masks and compare them with aligned reference silhouettes using IoU, aspect, and vertical width profiles.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --ref  string; required — mesh id or name
  --front  string — front reference image path
  --side  string — side reference image path
  --threequarter  string — 45-degree reference image path
  --references  object — reference path map
  --sample-vs  array — bottom-to-top normalized profile sample positions
  --resolution  number — comparison mask resolution 64..512; defaults 256
  --padding  number — normalized vertical padding; defaults 0.06
  --threshold  number — reference silhouette color-distance threshold; defaults 36
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs 3d mesh evaluate reference 'REF'
```



## bangs 3d mesh generate



```text
Usage: bangs 3d mesh generate [--target TARGET] [--path <value>] [--script <value>] [--input <json>] [--name <value>] [--ref <value>] [--material-slots <json>] [--create-object] [--object-name <value>] [--position <json>] [--rotation <json>] [--scale <json>] [--front <value>] [--side <value>] [--threequarter <value>] [--threequarter-mode <value>] [--resolution <number>] [--threshold <number>] [--size <number>] [--smooth-iterations <number>] [--smooth-factor <number>] [--volume-smooth-iterations <number>] [--volume-smooth-factor <number>] [--iso-level <number>] [--field-mode <value>] [--sdf-softness <number>]
Access: [write]
Generate raw MeshData from LLM-authored JavaScript or aligned multi-view silhouettes using a smoothed scalar-field visual hull.

Subcommands:
  iterate  [write]  Run generator -> silhouette evaluation -> parametric fit repeatedly and restore the…; bangs 3d mesh generate iterate --help
Run `bangs 3d mesh generate <command> --help` for subcommand options.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --path  string — workspace JavaScript path; script must return MeshData or THREE.BufferGeometry
  --script  string — inline JavaScript body; use return {...}
  --input  object — JSON data passed to script as input
  --name  string — generated mesh name
  --ref  string — existing mesh id/name to replace instead of creating a new mesh
  --material-slots  array — generated mesh material slots
  --create-object  boolean  (--no-create-object sets false) — create a visible object for a new mesh; defaults true
  --object-name  string — generated object name
  --position  array — new object position
  --rotation  array — new object rotation
  --scale  array — new object scale
  --front  string — aligned front reference image path
  --side  string — aligned side reference image path
  --threequarter  string — aligned 45-degree reference image path
  --threequarter-mode  string — validate (default), strict, or ignore; validate scores 45° fit without cutting geometry
  --resolution  number — visual-hull grid resolution 16..96; defaults 48
  --threshold  number — background color-distance threshold; defaults 36
  --size  number — generated normalized cube world size; defaults 6
  --smooth-iterations  number — optional post-generation Laplacian smoothing iterations
  --smooth-factor  number — post-generation smoothing factor; defaults 0.18
  --volume-smooth-iterations  number — optional 3D field smoothing 0..6; defaults 0 for sdf, 2 for occupancy
  --volume-smooth-factor  number — scalar-field six-neighbor diffusion factor 0..1; defaults 0.40
  --iso-level  number — iso-surface threshold; defaults 0.5 for sdf and 0.42 for occupancy
  --field-mode  string — sdf (default) or occupancy
  --sdf-softness  number — normalized signed-distance transition width 0.001..0.25; defaults 0.025
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs 3d mesh generate iterate



```text
Usage: bangs 3d mesh generate iterate [--target TARGET] --generator-path <value> [--params-path <value>] [--params <json>] [--front <value>] [--side <value>] [--threequarter <value>] [--references <json>] [--mesh-name <value>] [--object-name <value>] [--ref <value>] [--max-iterations <number>] [--target-score <number>] [--gain <number>] [--min-scale <number>] [--max-scale <number>] [--max-step <number>] [--resolution <number>] [--padding <number>] [--threshold <number>] [--history-path <value>]
Access: [write]
Run generator -> silhouette evaluation -> parametric fit repeatedly and restore the best-scoring generated mesh.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --generator-path  string; required — LLM-authored generator JavaScript path
  --params-path  string — parameter JSON path; defaults beside generator
  --params  object — inline starting params
  --front  string — front reference image path
  --side  string — side reference image path
  --threequarter  string — 45-degree reference image path
  --references  object — reference map
  --mesh-name  string — generated mesh name
  --object-name  string — generated object name
  --ref  string — existing mesh to replace
  --max-iterations  number — iteration limit 1..20; defaults 6
  --target-score  number — stop score 0..1; defaults 0.92
  --gain  number — profile fit gain
  --min-scale  number — minimum band scale
  --max-scale  number — maximum band scale
  --max-step  number — maximum relative band update per iteration
  --resolution  number — evaluation mask resolution
  --padding  number — evaluation mask padding
  --threshold  number — reference mask threshold
  --history-path  string — optional iteration history JSON path
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs 3d mesh generate iterate 'GENERATOR_PATH'
```



## bangs 3d mesh generator fit



```text
Usage: bangs 3d mesh generator fit [--target TARGET] [--params-path <value>] [--params <json>] [--evaluation <json>] [--evaluation-path <value>] [--gain <number>] [--min-scale <number>] [--max-scale <number>] [--max-step <number>] [--write]
Access: [write]
Update parametric generator width/depth profile bands from a reference evaluation result.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --params-path  string — generator parameter JSON path
  --params  object — inline params object
  --evaluation  object — inline mesh evaluate reference result
  --evaluation-path  string — evaluation JSON path
  --gain  number — fit gain 0.01..1
  --min-scale  number — minimum band scale
  --max-scale  number — maximum band scale
  --max-step  number — maximum relative change per iteration
  --write  boolean  (--no-write sets false) — persist params when paramsPath is provided; defaults true
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs 3d mesh get



```text
Usage: bangs 3d mesh get [--target TARGET] --ref <value> [--vertex-start <number>] [--vertex-count <number>] [--face-start <number>] [--face-count <number>] [--include-normals] [--include-uvs]
Access: [read]
Low-level mesh read. Use mesh inspect first when possible; request only the vertex/face range actually needed.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --ref  string; required — mesh id or name
  --vertex-start  number — first vertex index for ranged read
  --vertex-count  number — number of vertices to return
  --face-start  number — first triangle index for ranged read
  --face-count  number — number of triangles to return
  --include-normals  boolean  (--no-include-normals sets false) — include normals in ranged read; defaults true
  --include-uvs  boolean  (--no-include-uvs sets false) — include UVs in ranged read; defaults true
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs 3d mesh get 'REF'
```



## bangs 3d mesh inspect



```text
Usage: bangs 3d mesh inspect [--target TARGET] --ref <value>
Access: [read]
Preferred first mesh read. Return compact raw-mesh statistics, bounds and selection counts without large vertex arrays.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --ref  string; required — mesh id or name
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs 3d mesh inspect 'REF'
```



## bangs 3d mesh list



```text
Usage: bangs 3d mesh list [--target TARGET]
Access: [read]
List meshes with vertex/face counts.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs 3d mesh merge



```text
Usage: bangs 3d mesh merge [--target TARGET] --objects <json> [--apply] [--name <value>] [--keep-sources]
Access: [write]
Preview explicit static mesh objects grouped by matching material ID and UV layout. apply:true replaces compatible source objects with merged copies in the current document. Source mesh data and disk files remain. Save a source copy first. Skins, object animation, different parents and referenced sources are blocked.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --objects  array; required — 2..256 explicit leaf mesh object IDs or unique names; groups are not expanded
  --apply  boolean  (--no-apply sets false) — False returns blockers/group plan; true applies atomically
  --name  string — Prefix for generated object and mesh names
  --keep-sources  boolean  (--no-keep-sources sets false) — True keeps sources intact and creates hidden comparison copies. Default false replaces compatible source objects. Hidden copies also export with current export-all settings; use a dedicated final document.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs 3d mesh patch



```text
Usage: bangs 3d mesh patch [--target TARGET] --ref <value> [--vertices <json>] [--faces-add <json>] [--faces-remove <json>] [--path <value>]
Access: [write]
Low-level local geometry edit. Patch only the required vertices/faces or load a large patch from --path. Returns compact mutation metadata; explicit get commands return full buffers when required.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --ref  string; required — mesh id or name
  --vertices  array — vertex patches [[index,x,y,z], ...]
  --faces-add  array — triangle indices to append [[a,b,c], ...]
  --faces-remove  array — triangle indexes to remove
  --path  string — workspace JSON patch path
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs 3d mesh patch 'REF'
```



## bangs 3d mesh regenerate



```text
Usage: bangs 3d mesh regenerate [--target TARGET] --ref <value> [--faces <json>] [--path <value>] [--script <value>] [--input <json>] [--preserve-boundary] [--smooth-iterations <number>] [--smooth-method <value>] [--lambda <number>] [--mu <number>] [--smooth-factor <number>] [--boundary-mode <value>] [--fit-boundary] [--transition-subdivide <number>] [--transition-smooth-iterations <number>] [--transition-rings <number>] [--transition-smooth-method <value>] [--transition-lambda <number>] [--transition-mu <number>] [--transition-smooth-factor <number>] [--reference <value>] [--reference-view <value>] [--references <json>] [--reference-threshold <number>] [--reference-samples <number>]
Access: [write]
Regenerate a selected mesh region from LLM-authored code with optional local image silhouette constraints, then replace/weld/refine with rollback.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --ref  string; required — mesh id or name
  --faces  array — explicit host face indices; otherwise current selection faces
  --path  string — workspace JavaScript path
  --script  string — inline JavaScript body; return replacement MeshData or THREE.BufferGeometry
  --input  object — arbitrary JSON passed as context.input
  --preserve-boundary  boolean  (--no-preserve-boundary sets false) — reuse source region boundaryLoops when script omits them; defaults true
  --smooth-iterations  number — optional post-replace smoothing iterations
  --smooth-method  string — taubin (default) or laplacian
  --lambda  number — Taubin lambda
  --mu  number — Taubin mu
  --smooth-factor  number — Laplacian factor
  --boundary-mode  string — auto (default), weld, or bridge
  --fit-boundary  boolean  (--no-fit-boundary sets false) — fit replacement boundary to host before insertion
  --transition-subdivide  number — subdivide bridge faces locally 0..3 times
  --transition-smooth-iterations  number — Taubin/Laplacian smoothing iterations around bridge
  --transition-rings  number — adjacent vertex rings included in transition smoothing; defaults 1
  --transition-smooth-method  string — taubin (default) or laplacian
  --transition-lambda  number — Taubin lambda for bridge transition
  --transition-mu  number — Taubin mu for bridge transition
  --transition-smooth-factor  number — Laplacian factor for bridge transition
  --reference  string — single reference image path for local regeneration
  --reference-view  string — view name for --reference; defaults front
  --references  object — multi-view reference map, e.g. {"front":"/path/f.png","side":"/path/s.png"}
  --reference-threshold  number — background color-distance silhouette threshold; defaults 36
  --reference-samples  number — silhouette row/column profile samples 8..256; defaults 64
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs 3d mesh regenerate 'REF'
```



## bangs 3d mesh region get



```text
Usage: bangs 3d mesh region get [--target TARGET] --ref <value> [--faces <json>] [--include-mesh] [--path <value>]
Access: [write]
Extract the current/explicit face region, including raw local MeshData and ordered boundary loops.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --ref  string; required — mesh id or name
  --faces  array — explicit face indices; otherwise current selection faces
  --include-mesh  boolean  (--no-include-mesh sets false) — include full extracted MeshData; defaults true
  --path  string — optional workspace JSON output path for large region data
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs 3d mesh region get 'REF'
```



## bangs 3d mesh region refine



```text
Usage: bangs 3d mesh region refine [--target TARGET] --ref <value> --faces <json> [--subdivide-iterations <number>] [--rings <number>] [--smooth-iterations <number>] [--method <value>] [--lambda <number>] [--mu <number>] [--factor <number>] [--preserve-boundary]
Access: [write]
Locally subdivide selected transition faces, expand adjacent vertex rings, and smooth only that neighborhood.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --ref  string; required — mesh id or name
  --faces  array; required — face indices to refine
  --subdivide-iterations  number — local triangle subdivision 0..3
  --rings  number — adjacent vertex rings for smoothing; defaults 1
  --smooth-iterations  number — smoothing iterations
  --method  string — taubin (default recommended) or laplacian
  --lambda  number — Taubin lambda
  --mu  number — Taubin mu
  --factor  number — Laplacian factor
  --preserve-boundary  boolean  (--no-preserve-boundary sets false) — preserve smoothing selection boundary
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs 3d mesh region remove



```text
Usage: bangs 3d mesh region remove [--target TARGET] --ref <value> [--faces <json>] [--compact]
Access: [write]
Delete selected/explicit faces to create an open region and optionally compact unreferenced vertices.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --ref  string; required — mesh id or name
  --faces  array — explicit face indices; otherwise current selection faces
  --compact  boolean  (--no-compact sets false) — remove unreferenced vertices; defaults true
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs 3d mesh region remove 'REF'
```



## bangs 3d mesh region replace



```text
Usage: bangs 3d mesh region replace [--target TARGET] --ref <value> [--faces <json>] [--path <value>] [--replacement <json>] [--boundary-mode <value>] [--fit-boundary] [--transition-subdivide <number>] [--transition-smooth-iterations <number>] [--transition-rings <number>] [--transition-smooth-method <value>] [--transition-lambda <number>] [--transition-mu <number>] [--transition-smooth-factor <number>]
Access: [write]
Replace selected/explicit faces with replacement MeshData; equal boundaries weld exactly, mismatched boundaries can auto-bridge.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --ref  string; required — mesh id or name
  --faces  array — explicit host face indices; otherwise current selection faces
  --path  string — workspace JSON replacement path; accepts MeshData, region export, or object with region
  --replacement  object — inline replacement MeshData
  --boundary-mode  string — auto (default), weld, or bridge
  --fit-boundary  boolean  (--no-fit-boundary sets false) — similarity-fit replacement to the single host boundary before weld/bridge
  --transition-subdivide  number — subdivide bridge faces locally 0..3 times
  --transition-smooth-iterations  number — Taubin/Laplacian smoothing iterations around bridge
  --transition-rings  number — adjacent vertex rings included in transition smoothing; defaults 1
  --transition-smooth-method  string — taubin (default) or laplacian
  --transition-lambda  number — Taubin lambda for bridge transition
  --transition-mu  number — Taubin mu for bridge transition
  --transition-smooth-factor  number — Laplacian factor for bridge transition
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs 3d mesh region replace 'REF'
```



## bangs 3d mesh remesh



```text
Usage: bangs 3d mesh remesh [--target TARGET] --ref <value> --mode <value> [--tolerance <number>] [--iterations <number>] [--max-edge-length <number>] [--weld-tolerance <number>] [--smooth-iterations <number>] [--smooth-method <value>] [--lambda <number>] [--mu <number>] [--smooth-factor <number>] [--min-edge-length <number>] [--collapse-iterations <number>] [--faces <json>] [--local] [--preserve-boundary]
Access: [write]
Deterministically weld, uniformly subdivide, or adaptively split edges above a target length with optional weld/smoothing.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --ref  string; required — mesh id or name
  --mode  string; required — weld, subdivide, or adaptive
  --tolerance  number — weld position tolerance; defaults 1e-5
  --iterations  number — subdivide iterations 1..3
  --max-edge-length  number — adaptive split threshold
  --weld-tolerance  number — optional post-adaptive weld tolerance
  --smooth-iterations  number — optional post-adaptive smoothing iterations
  --smooth-method  string — taubin (default) or laplacian
  --lambda  number — Taubin lambda
  --mu  number — Taubin mu
  --smooth-factor  number — Laplacian factor
  --min-edge-length  number — adaptive short-edge collapse threshold; 0 disables collapse
  --collapse-iterations  number — greedy short-edge collapse passes
  --faces  array — explicit local face region for adaptive mode
  --local  boolean  (--no-local sets false) — use current face selection as adaptive region
  --preserve-boundary  boolean  (--no-preserve-boundary sets false) — skip boundary/nonmanifold edge collapse; defaults true
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs 3d mesh remove



```text
Usage: bangs 3d mesh remove [--target TARGET] --ref <value>
Access: [write]
Remove an unreferenced mesh.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --ref  string; required — mesh id or name
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs 3d mesh remove 'REF'
```



## bangs 3d mesh repair



```text
Usage: bangs 3d mesh repair [--target TARGET] --ref <value> [--apply] [--weld] [--weld-mode <value>] [--weld-tolerance <number>] [--attribute-tolerance <number>] [--area-epsilon <number>] [--remove-degenerate] [--remove-duplicate-faces] [--repair-winding] [--compact] [--recompute-normals] [--reset-simulations]
Access: [write]
Inspect and optionally repair common mesh topology problems: duplicate vertices/faces, degenerate faces, winding, orphan vertices and normals. Report-only by default.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --ref  string; required — mesh id or name
  --apply  boolean  (--no-apply sets false) — apply repair; default false (report only)
  --weld  boolean  (--no-weld sets false) — weld duplicate vertices; default true
  --weld-mode  string — compatible (preserve normal/UV/skin seams) or position; default compatible
  --weld-tolerance  number — position weld tolerance; default 1e-6
  --attribute-tolerance  number — normal/UV/skin compatibility tolerance; default 1e-6
  --area-epsilon  number — triangle area threshold for degenerate detection; default 1e-12
  --remove-degenerate  boolean  (--no-remove-degenerate sets false) — remove degenerate/zero-area faces; default true
  --remove-duplicate-faces  boolean  (--no-remove-duplicate-faces sets false) — remove duplicate geometric faces; default true
  --repair-winding  boolean  (--no-repair-winding sets false) — repair neighboring face winding and closed-component orientation; default true
  --compact  boolean  (--no-compact sets false) — remove orphan vertices; default true
  --recompute-normals  boolean  (--no-recompute-normals sets false) — recompute vertex normals after repair; default true
  --reset-simulations  boolean  (--no-reset-simulations sets false) — allow vertex-index remap on simulated mesh and remap pins/chains; default false
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs 3d mesh repair 'REF'
```



## bangs 3d mesh sculpt



```text
Usage: bangs 3d mesh sculpt [--target TARGET] --ref <value> [--operation <value>] --center <json> --radius <number> [--strength <number>] [--falloff <value>] [--delta <json>] [--normal <json>] [--axis <value>] [--invert] [--vertices <json>] [--selection-only] [--dynamic-topology] [--target-edge-length <number>] [--refine-iterations <number>] [--refine-radius-scale <number>]
Access: [write]
Apply a spatial sculpt brush with falloff. Supports draw/inflate, smooth, flatten, grab and pinch, with optional local dynamic-topology edge refinement.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --ref  string; required — mesh id or name
  --operation  string — draw, inflate, smooth, flatten, grab, or pinch
  --center  array; required — brush center [x,y,z] in mesh local space
  --radius  number; required — brush radius
  --strength  number — brush strength
  --falloff  string — smooth, linear, sharp, or constant
  --delta  array — grab movement [x,y,z]
  --normal  array — flatten plane normal
  --axis  string — flatten axis x/y/z when normal omitted
  --invert  boolean  (--no-invert sets false) — invert inflate direction
  --vertices  array — optional vertex subset
  --selection-only  boolean  (--no-selection-only sets false) — limit brush to current mesh selection
  --dynamic-topology  boolean  (--no-dynamic-topology sets false) — locally refine long edges inside the brush before sculpting; unskinned meshes only
  --target-edge-length  number — dynamic-topology target edge length; default radius*0.35
  --refine-iterations  number — local refinement passes 1..3; default 1
  --refine-radius-scale  number — refinement region radius multiplier; default 1.15
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs 3d mesh select



```text
Usage: bangs 3d mesh select [--target TARGET] --ref <value> [--mode <value>] [--vertices <json>] [--faces <json>] [--min <json>] [--max <json>] [--center <json>] [--radius <number>] [--seed-vertex <number>] [--seed-face <number>] [--face-mode <value>] [--invert] [--include-indices]
Access: [write]
Select raw vertices/faces by all, explicit indices, bounds, sphere, or connected component.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --ref  string; required — mesh id or name
  --mode  string — all, vertices, faces, bounds, sphere, or connected
  --vertices  array — explicit vertex indices
  --faces  array — explicit face indices
  --min  array — bounds minimum [x,y,z]
  --max  array — bounds maximum [x,y,z]
  --center  array — sphere center [x,y,z]
  --radius  number — sphere radius
  --seed-vertex  number — connected-component seed vertex
  --seed-face  number — connected-component seed face
  --face-mode  string — all or any selected vertices when deriving faces
  --invert  boolean  (--no-invert sets false) — invert final selection
  --include-indices  boolean  (--no-include-indices sets false) — return full selected index arrays
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs 3d mesh select 'REF'
```



## bangs 3d mesh selection clear



```text
Usage: bangs 3d mesh selection clear [--target TARGET]
Access: [write]
Clear the current raw mesh selection.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs 3d mesh selection get



```text
Usage: bangs 3d mesh selection get [--target TARGET] [--include-indices]
Access: [read]
Read the current raw vertex/face selection.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --include-indices  boolean  (--no-include-indices sets false) — include vertexIndices and faceIndices; defaults false
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs 3d mesh semantic get



```text
Usage: bangs 3d mesh semantic get [--target TARGET] --ref <value> --name <value>
Access: [read]
Read one semantic region with raw vertex/face indices.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --ref  string; required — mesh id or name
  --name  string; required — semantic region name
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs 3d mesh semantic list



```text
Usage: bangs 3d mesh semantic list [--target TARGET] --ref <value>
Access: [read]
List semantic region names, tags, and vertex/face counts for one mesh.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --ref  string; required — mesh id or name
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs 3d mesh semantic list 'REF'
```



## bangs 3d mesh semantic remove



```text
Usage: bangs 3d mesh semantic remove [--target TARGET] --ref <value> --name <value>
Access: [write]
Remove one semantic region index from a mesh.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --ref  string; required — mesh id or name
  --name  string; required — semantic region name
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs 3d mesh semantic select



```text
Usage: bangs 3d mesh semantic select [--target TARGET] --ref <value> --name <value> [--include-indices]
Access: [write]
Load a named semantic region into the current raw mesh selection.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --ref  string; required — mesh id or name
  --name  string; required — semantic region name
  --include-indices  boolean  (--no-include-indices sets false) — return full index arrays
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs 3d mesh semantic set



```text
Usage: bangs 3d mesh semantic set [--target TARGET] --ref <value> --name <value> [--vertices <json>] [--faces <json>] [--derive-faces] [--face-mode <value>] [--tags <json>]
Access: [write]
Create/update a named semantic region from explicit indices or the current mesh selection.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --ref  string; required — mesh id or name
  --name  string; required — semantic region name
  --vertices  array — explicit vertex indices; current selection if omitted with faces
  --faces  array — explicit face indices; current selection if all indices omitted
  --derive-faces  boolean  (--no-derive-faces sets false) — derive faces from vertices; defaults true
  --face-mode  string — all or any when deriving faces
  --tags  array — optional semantic tags
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs 3d mesh set



```text
Usage: bangs 3d mesh set [--target TARGET] --ref <value> [--name <value>] [--positions <json>] [--indices <json>] [--normals <json>] [--uvs <json>] [--material-slots <json>] [--uv-sets <json>]
Access: [write]
Replace mesh data in bulk. Use --json for nested data. Returns compact mutation metadata; explicit get commands return full buffers when required.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --ref  string; required — mesh id or name
  --name  string — name
  --positions  array — positions
  --indices  array — indices
  --normals  array — normals
  --uvs  array — uvs
  --material-slots  array — materialSlots
  --uv-sets  array — additional UV sets [UV1, UV2, UV3], each flattened [u,v,...]
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs 3d mesh set 'REF'
```



## bangs 3d mesh simplify



```text
Usage: bangs 3d mesh simplify [--target TARGET] --ref <value> [--ratio <number>] [--target-faces <number>] [--target-error <number>] [--preserve-boundary] [--regularize] [--permissive] [--compact]
Access: [write]
Atomically simplify triangles with bundled meshoptimizer. Validate before commit and roll back scene errors. Optional compact removes unused vertices; SDF, semantic regions, modifiers and simulations must be finalized first.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --ref  string; required — mesh id or name
  --ratio  number — target face ratio, default 0.5
  --target-faces  number — explicit target face count
  --target-error  number — relative simplification error, default 0.01
  --preserve-boundary  boolean  (--no-preserve-boundary sets false) — lock border vertices, default true
  --regularize  boolean  (--no-regularize sets false) — prefer regular triangles
  --permissive  boolean  (--no-permissive sets false) — allow collapses across attribute discontinuities
  --compact  boolean  (--no-compact sets false) — Also remove unused vertices and remap normal/UV/skin attributes. Default false preserves the vertex buffer.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs 3d mesh simplify 'REF'
```



## bangs 3d mesh smooth



```text
Usage: bangs 3d mesh smooth [--target TARGET] --ref <value> [--vertices <json>] [--all] [--iterations <number>] [--factor <number>] [--preserve-boundary] [--method <value>] [--lambda <number>] [--mu <number>]
Access: [write]
Smooth current/raw vertex selection with Laplacian or volume-preserving Taubin passes.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --ref  string; required — mesh id or name
  --vertices  array — optional explicit vertex indices
  --all  boolean  (--no-all sets false) — smooth all vertices
  --iterations  number — 1..50 iterations; defaults 1
  --factor  number — 0..1 blend factor; defaults 0.5
  --preserve-boundary  boolean  (--no-preserve-boundary sets false) — leave vertices touching unselected neighbors unchanged
  --method  string — laplacian (default) or taubin
  --lambda  number — Taubin positive pass coefficient; defaults 0.5
  --mu  number — Taubin negative pass coefficient; defaults -0.53
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs 3d mesh smooth 'REF'
```



## bangs 3d mesh texture project



```text
Usage: bangs 3d mesh texture project [--target TARGET] --ref <value> [--front <value>] [--side <value>] [--threequarter <value>] [--references <json>] [--output <value>] [--tile-height <number>] [--texture <value>] [--texture-name <value>] [--material <value>] [--material-name <value>] [--metallic <number>] [--roughness <number>] [--update-objects]
Access: [write]
Build a local reference-image atlas and project front/side/threequarter images onto mesh faces by normal direction, generating UVs/material/texture.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --ref  string; required — mesh id or name
  --front  string — front reference image path
  --side  string — side reference image path
  --threequarter  string — 45-degree reference image path
  --references  object — reference map with front/side/threequarter paths
  --output  string — optional workspace PNG atlas path
  --tile-height  number — atlas tile height 32..2048
  --texture  string — texture id/name to create/update
  --texture-name  string — texture display name
  --material  string — material id/name to create/update
  --material-name  string — material display name
  --metallic  number — material metallic
  --roughness  number — material roughness
  --update-objects  boolean  (--no-update-objects sets false) — update objects referencing mesh to projected material; defaults true
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs 3d mesh texture project 'REF'
```



## bangs 3d mesh texture semantic



```text
Usage: bangs 3d mesh texture semantic [--target TARGET] --ref <value> --styles <json> [--default <value>] [--output <value>] [--height <number>] [--texture <value>] [--texture-name <value>] [--material <value>] [--material-name <value>] [--metallic <number>] [--roughness <number>] [--update-objects]
Access: [write]
Create a local palette/vertical-gradient texture from semantic region names and assign UVs without multi-view seams.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --ref  string; required — mesh id or name
  --styles  object; required — map semantic region name to color string or color array top-to-bottom
  --default  string — default color for unstyled vertices
  --output  string — optional palette PNG output path
  --height  number — gradient texture height 64..1024
  --texture  string — texture id/name
  --texture-name  string — texture display name
  --material  string — material id/name
  --material-name  string — material display name
  --metallic  number — material metallic
  --roughness  number — material roughness
  --update-objects  boolean  (--no-update-objects sets false) — update objects referencing mesh; defaults true
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs 3d mesh uv copy



```text
Usage: bangs 3d mesh uv copy [--target TARGET] --ref <value> --from-channel <number> --to-channel <number>
Access: [write]
Copy one complete UV channel to another channel on the same mesh. Returns compact mutation metadata; explicit get commands return full buffers when required.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --ref  string; required — mesh id or name
  --from-channel  number; required — source channel 0..3
  --to-channel  number; required — destination channel 0..3
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs 3d mesh uv get



```text
Usage: bangs 3d mesh uv get [--target TARGET] --ref <value> [--channel <number>]
Access: [read]
Read one UV channel 0..3 from MeshData.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --ref  string; required — mesh id or name
  --channel  number — UV channel 0..3; default 0
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs 3d mesh uv get 'REF'
```



## bangs 3d mesh uv remove



```text
Usage: bangs 3d mesh uv remove [--target TARGET] --ref <value> --channel <number>
Access: [write]
Clear one UV channel without changing mesh topology.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --ref  string; required — mesh id or name
  --channel  number; required — UV channel 0..3
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs 3d mesh uv set



```text
Usage: bangs 3d mesh uv set [--target TARGET] --ref <value> [--channel <number>] --uvs <json>
Access: [write]
Replace one UV channel 0..3 with vertex-aligned UV values. Returns compact mutation metadata; explicit get commands return full buffers when required.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --ref  string; required — mesh id or name
  --channel  number — UV channel 0..3; default 0
  --uvs  array; required — flat or [[u,v],...] values matching vertex count
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs 3d mesh uv unwrap



```text
Usage: bangs 3d mesh uv unwrap [--target TARGET] --ref <value> [--resolution <number>] [--padding <number>] [--max-iterations <number>] [--brute-force]
Access: [write]
Generate UVs with embedded xatlas WASM. Seam vertices are duplicated and skin weights are remapped through xatlas xref data. Returns compact mutation metadata; explicit get commands return full buffers when required.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --ref  string; required — mesh id or name
  --resolution  number — atlas resolution, default 1024
  --padding  number — chart padding in texels, default 2
  --max-iterations  number — chart iterations
  --brute-force  boolean  (--no-brute-force sets false) — use brute-force chart packing
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs 3d mesh uv unwrap 'REF'
```
