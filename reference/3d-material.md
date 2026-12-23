# 3d-material · Bangstick CLI

[All commands](../docs/en/commands.md) · [한국어](../docs/ko/commands.md)

The blocks below describe syntax. Replace placeholders and check the installed help before running a command.


## bangs 3d material get



```text
Usage: bangs 3d material get [--target TARGET] --ref <value>
Access: [read]
Read one material.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --ref  string; required — material id or name
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs 3d material get 'REF'
```



## bangs 3d material graph clear



```text
Usage: bangs 3d material graph clear [--target TARGET] --ref <value>
Access: [write]
Remove stored material graph metadata without resetting already compiled material values.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --ref  string; required — material id or name
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs 3d material graph clear 'REF'
```



## bangs 3d material graph compile



```text
Usage: bangs 3d material graph compile [--target TARGET] --ref <value>
Access: [write]
Compile a stored LLM material graph into standard PBR/toon MaterialData fields.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --ref  string; required — material id or name
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs 3d material graph compile 'REF'
```



## bangs 3d material graph get



```text
Usage: bangs 3d material graph get [--target TARGET] --ref <value>
Access: [read]
Read the stored LLM material graph for one material.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --ref  string; required — material id or name
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs 3d material graph get 'REF'
```



## bangs 3d material graph set



```text
Usage: bangs 3d material graph set [--target TARGET] --ref <value> --graph <json> [--compile]
Access: [write]
Store a compact LLM material graph and compile it to standard MaterialData by default. Supported nodes: color, scalar, texture, multiply, output.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --ref  string; required — material id or name
  --graph  object; required — {nodes:[...],output:"nodeId"}
  --compile  boolean  (--no-compile sets false) — compile immediately; default true
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs 3d material list



```text
Usage: bangs 3d material list [--target TARGET]
Access: [read]
List model materials.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs 3d material set



```text
Usage: bangs 3d material set [--target TARGET] --ref <value> [--name <value>] [--base-color <value>] [--metallic <number>] [--roughness <number>] [--base-color-texture <value>] [--normal-texture <value>] [--metallic-texture <value>] [--roughness-texture <value>] [--ao-texture <value>] [--orm-texture <value>] [--alpha-texture <value>] [--emissive-texture <value>] [--normal-scale <json>] [--emissive-color <value>] [--emissive-intensity <number>] [--opacity <number>] [--transparent] [--alpha-test <number>] [--double-sided] [--base-color-uv <number>] [--normal-uv <number>] [--metallic-uv <number>] [--roughness-uv <number>] [--ao-uv <number>] [--alpha-uv <number>] [--emissive-uv <number>] [--orm-uv <number>] [--shading-model <value>] [--ramp-texture <value>]
Access: [write]
Create or update a PBR or toon material with standard texture slots, per-texture UV channels, transparency and optional toon ramp.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --ref  string; required — material id or name
  --name  string — name
  --base-color  string — baseColor
  --metallic  number — metallic
  --roughness  number — roughness
  --base-color-texture  string — texture id/name; empty clears the base-color texture
  --normal-texture  string — normal texture id/name; empty clears
  --metallic-texture  string — metallic/blue-channel texture id/name; empty clears
  --roughness-texture  string — roughness/green-channel texture id/name; empty clears
  --ao-texture  string — ambient-occlusion/red-channel texture id/name; empty clears
  --orm-texture  string — convenience packed ORM texture; sets AO + roughness + metallic slots together
  --alpha-texture  string — alpha texture id/name; empty clears
  --emissive-texture  string — emissive texture id/name; empty clears
  --normal-scale  array — normal map scale [x,y]
  --emissive-color  string — emissive color
  --emissive-intensity  number — emissive intensity
  --opacity  number — opacity 0..1
  --transparent  boolean  (--no-transparent sets false) — enable blending
  --alpha-test  number — alpha cutoff 0..1
  --double-sided  boolean  (--no-double-sided sets false) — render both sides
  --base-color-uv  number — texture UV channel 0..3; default 0
  --normal-uv  number — texture UV channel 0..3; default 0
  --metallic-uv  number — texture UV channel 0..3; default 0
  --roughness-uv  number — texture UV channel 0..3; default 0
  --ao-uv  number — texture UV channel 0..3; default 1
  --alpha-uv  number — texture UV channel 0..3; default 0
  --emissive-uv  number — texture UV channel 0..3; default 0
  --orm-uv  number — texture UV channel 0..3; default 0
  --shading-model  string — pbr or toon
  --ramp-texture  string — toon gradient/ramp texture id/name; empty clears
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs 3d material set 'REF'
```
