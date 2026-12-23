# 3d-object · Bangstick CLI

[All commands](../docs/en/commands.md) · [한국어](../docs/ko/commands.md)

The blocks below describe syntax. Replace placeholders and check the installed help before running a command.


## bangs 3d object create



```text
Usage: bangs 3d object create [--target TARGET] [--name <value>] [--mesh <value>] [--material <value>] [--skin <value>] [--parent <value>] [--position <json>] [--rotation <json>] [--scale <json>] [--visible]
Access: [write]
Create a model object referencing a mesh.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --name  string — name
  --mesh  string — mesh
  --material  string — material
  --skin  string — skin id or name
  --parent  string — parent
  --position  array — position
  --rotation  array — rotation
  --scale  array — scale
  --visible  boolean  (--no-visible sets false) — visible
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs 3d object get



```text
Usage: bangs 3d object get [--target TARGET] --ref <value>
Access: [read]
Read one object.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --ref  string; required — object id or name
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs 3d object get 'REF'
```



## bangs 3d object list



```text
Usage: bangs 3d object list [--target TARGET]
Access: [read]
List model objects, mesh references, parents and transforms.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs 3d object parent



```text
Usage: bangs 3d object parent [--target TARGET] --ref <value> [--parent <value>]
Access: [write]
Set or clear an object parent.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --ref  string; required — object id or name
  --parent  string — parent id/name; omit to clear
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs 3d object parent 'REF'
```



## bangs 3d object remove



```text
Usage: bangs 3d object remove [--target TARGET] --ref <value> [--recursive]
Access: [write]
Remove an object.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --ref  string; required — object id or name
  --recursive  boolean  (--no-recursive sets false) — remove descendants
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs 3d object remove 'REF'
```



## bangs 3d object set



```text
Usage: bangs 3d object set [--target TARGET] --ref <value> [--name <value>] [--mesh <value>] [--material <value>] [--skin <value>] [--parent <value>] [--position <json>] [--rotation <json>] [--scale <json>] [--visible]
Access: [write]
Update object mesh, transform, visibility or material.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --ref  string; required — object id or name
  --name  string — name
  --mesh  string — mesh
  --material  string — material
  --skin  string — skin id or name
  --parent  string — parent
  --position  array — position
  --rotation  array — rotation
  --scale  array — scale
  --visible  boolean  (--no-visible sets false) — visible
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs 3d object set 'REF'
```
