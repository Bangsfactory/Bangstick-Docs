# studio-paint-layer · Bangstick CLI

[All commands](../docs/en/commands.md) · [한국어](../docs/ko/commands.md)

The blocks below describe syntax. Replace placeholders and check the installed help before running a command.


## bangs studio paint layer advanced transform



```text
Usage: bangs studio paint layer advanced transform [--target TARGET] [--id <number>] [--mode <value>] [--points <json>] [--grid <number>] [--shear-x <number>] [--shear-y <number>]
Access: [write]
Transform selected sibling layers/groups while retaining a self-contained editable layered source and control points. Selecting an existing editable transform updates the same layer from its original source. Output limit: 16 megapixels; project limit: 32 MiB. No active pixel selection.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --id  number — Optional layer ID, primarily for reediting an existing transform. Otherwise uses selected layers.
  --mode  string — perspective (default), skew or warp.
  --points  object — {items:[[x,y],...]} in row-major order: four corners for perspective, or grid*grid points for warp.
  --grid  number — Warp control grid size: 2, 3 or 4; default 4.
  --shear-x  number — Skew x factor -2..2; default 0.
  --shear-y  number — Skew y factor -2..2; default 0.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint layer clear



```text
Usage: bangs studio paint layer clear [--target TARGET] [--id <number>]
Access: [write]
Clear the specified or active layer as an undoable edit. Pixel/full, transparency and applicable position locks are respected.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --id  number — id
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint layer create



```text
Usage: bangs studio paint layer create [--target TARGET] [--name <value>]
Access: [write]
Create a blank layer, optionally name it, and return the resulting editor state.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --name  string — name
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint layer delete



```text
Usage: bangs studio paint layer delete [--target TARGET] [--id <number>]
Access: [write]
Delete the specified layer, or the active layer when ID is omitted, as one undoable edit.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --id  number — id
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint layer duplicate



```text
Usage: bangs studio paint layer duplicate [--target TARGET] [--id <number>] [--name <value>]
Access: [write]
Duplicate the specified layer, or the active layer when ID is omitted, optionally assigning a new name.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --id  number — id
  --name  string — name
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint layer flatten



```text
Usage: bangs studio paint layer flatten [--target TARGET]
Access: [write]
Flatten visible document layers into raster output as one destructive, undoable document edit.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint layer flip



```text
Usage: bangs studio paint layer flip [--target TARGET] [--id <number>] [--horizontal] [--vertical]
Access: [write]
Flip selected layers/groups, or the specified layer, horizontally and/or vertically. Original pixels and masks remain editable; one Undo.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --id  number — Layer ID; defaults to the active layer.
  --horizontal  boolean  (--no-horizontal sets false) — Flip horizontally. Choose at least one axis.
  --vertical  boolean  (--no-vertical sets false) — Flip vertically. Choose at least one axis.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint layer free transform



```text
Usage: bangs studio paint layer free transform [--target TARGET] [--x <number>] [--y <number>] [--width <number>] [--height <number>] [--rotate <number>] [--flip-x] [--flip-y]
Access: [write]
Apply the same session as Ctrl+T to the current pixel selection or selected layers. Geometry is in canvas pixels; rotation in degrees; flip flags are absolute target states. Keeps independent layer IDs and group hierarchy. Rotated nonuniform or vector/text scaling retains individual editable sources. One undoable transaction; invalid input or exceeded source limits leaves every target unchanged.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --x  number — Target left in document pixels; omitted preserves the current target.
  --y  number — Target top in document pixels; omitted preserves the current target.
  --width  number — Positive target width in document pixels; independent of height.
  --height  number — Positive target height in document pixels; independent of width.
  --rotate  number — Absolute target rotation in degrees.
  --flip-x  boolean  (--no-flip-x sets false) — Absolute horizontal flip state of the transform target.
  --flip-y  boolean  (--no-flip-y sets false) — Absolute vertical flip state of the transform target.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint layer group create



```text
Usage: bangs studio paint layer group create [--target TARGET] [--name <value>]
Access: [write]
Group selected sibling layers, preserving their order. Nested groups are supported; returns the new group ID.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --name  string — Group name; default Group, at most 120 characters.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint layer group move



```text
Usage: bangs studio paint layer group move [--target TARGET] [--group-id <number>]
Access: [write]
Move selected layer/group roots under a destination group, or to the document root when group_id is omitted. Cycles and locked groups are rejected.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --group-id  number — Destination group ID. Omit to move to the document root.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint layer group ungroup



```text
Usage: bangs studio paint layer group ungroup [--target TARGET]
Access: [write]
Remove selected group wrappers while preserving children and their visual stack order. Rejects group opacity, active masks, clipping or isolated blending that cannot be removed without changing appearance.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint layer list



```text
Usage: bangs studio paint layer list [--target TARGET]
Access: [read]
List layer IDs, order, names, types, visibility, opacity, blend mode, clipping, four lock flags, selected and active states; includes selectedLayerIds for multi-layer selection.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint layer mask apply



```text
Usage: bangs studio paint layer mask apply [--target TARGET] [--id <number>]
Access: [write]
Permanently rasterize a non-group layer with its mask; Undo restores editable original content and mask. Rasterize a group explicitly before applying its mask.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --id  number — Layer ID; defaults to the active layer.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint layer mask create



```text
Usage: bangs studio paint layer mask create [--target TARGET] [--id <number>] [--mode <value>] [--hide] [--linked]
Access: [write]
Add a non-destructive alpha mask from the current selection or reveal/hide all. Selects the mask for editing; does not alter source pixels.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --id  number — Layer ID; defaults to the active layer.
  --mode  string — selection (default, uses current selection when present) or all.
  --hide  boolean  (--no-hide sets false) — Invert initial visibility: hide selection/all. Default false.
  --linked  boolean  (--no-linked sets false) — Move and transform the mask with its layer. Default true.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint layer mask delete



```text
Usage: bangs studio paint layer mask delete [--target TARGET] [--id <number>]
Access: [write]
Remove only the mask and reveal the original layer. Undo restores the mask.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --id  number — Layer ID; defaults to the active layer.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint layer mask edit



```text
Usage: bangs studio paint layer mask edit [--target TARGET] [--id <number>] [--enabled]
Access: [write]
Select an existing mask for brush editing, or return to pixel editing with enabled=false. Does not create a document edit.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --id  number — Layer ID; defaults to the active layer.
  --enabled  boolean  (--no-enabled sets false) — True selects mask editing; false returns to pixels. Default true.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint layer mask info



```text
Usage: bangs studio paint layer mask info [--target TARGET] [--id <number>]
Access: [read]
Read mask dimensions, enabled/link state, density, feather and current edit target without changing the document.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --id  number — Layer ID; defaults to the active layer.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint layer mask invert



```text
Usage: bangs studio paint layer mask invert [--target TARGET] [--id <number>]
Access: [write]
Invert the stored mask alpha; source image pixels remain unchanged.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --id  number — Layer ID; defaults to the active layer.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint layer mask set



```text
Usage: bangs studio paint layer mask set [--target TARGET] [--id <number>] [--enabled] [--linked] [--density <number>] [--feather <number>]
Access: [write]
Set enabled, linked, density or feather without modifying source pixels. Unlink/link preserves current mask position.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --id  number — Layer ID; defaults to the active layer.
  --enabled  boolean  (--no-enabled sets false) — Enable or disable masking.
  --linked  boolean  (--no-linked sets false) — Link or unlink mask geometry from its layer.
  --density  number — Mask strength 0..100 percent.
  --feather  number — Non-destructive mask blur 0..250 pixels.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint layer mask to selection



```text
Usage: bangs studio paint layer mask to selection [--target TARGET] [--id <number>]
Access: [write]
Load the mask as a document-space alpha selection including partial transparency.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --id  number — Layer ID; defaults to the active layer.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint layer merge down



```text
Usage: bangs studio paint layer merge down [--target TARGET] [--id <number>]
Access: [write]
Merge the specified or active layer into the layer directly below it as one undoable edit.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --id  number — Optional layer id.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint layer move down



```text
Usage: bangs studio paint layer move down [--target TARGET] [--id <number>]
Access: [write]
Move the specified layer, or the active layer when ID is omitted, one step downward in layer order.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --id  number — id
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint layer move up



```text
Usage: bangs studio paint layer move up [--target TARGET] [--id <number>]
Access: [write]
Move the specified layer, or the active layer when ID is omitted, one step upward in layer order.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --id  number — id
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint layer rasterize



```text
Usage: bangs studio paint layer rasterize [--target TARGET] [--id <number>]
Access: [write]
Convert the specified or active unlocked pixel-content layer to a raster image. Pixel/full locks reject the edit; position/transparency locks, visibility, blend and clipping are preserved.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --id  number — id
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint layer rename



```text
Usage: bangs studio paint layer rename [--target TARGET] [--id <number>] --name <value>
Access: [write]
Rename the specified layer, or the active layer when ID is omitted, without changing its image content.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --id  number — id
  --name  string; required — name
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio paint layer rename 'NAME'
```



## bangs studio paint layer select



```text
Usage: bangs studio paint layer select [--target TARGET] --id <number> [--add] [--range]
Access: [write]
Select the exact layer ID. add toggles membership like Ctrl-click; range selects from the selection anchor like Shift-click; both extend the existing selection. Pixels and pixel selection are unchanged.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --id  number; required — id
  --add  boolean  (--no-add sets false) — Optional multi-selection membership toggle; with range, add the range. Defaults to false.
  --range  boolean  (--no-range sets false) — Select the range between the selection anchor and this ID. Defaults to false.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio paint layer select ID
```



## bangs studio paint layer set clipping



```text
Usage: bangs studio paint layer set clipping [--target TARGET] [--id <number>] --enabled
Access: [write]
Enable or disable clipping on the specified or active layer without replacing its blend mode. Legacy source-atop clipping is normalized to the independent flag.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --id  number — Layer ID; defaults to the active layer.
  --enabled  boolean; required  (--no-enabled sets false) — True clips to the layer below; false releases clipping.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint layer set composition



```text
Usage: bangs studio paint layer set composition [--target TARGET] [--id <number>] --mode <value>
Access: [write]
Set the compositing/blend mode on the specified layer, or the active layer when ID is omitted.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --id  number — id
  --mode  string; required — mode
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio paint layer set composition 'MODE'
```



## bangs studio paint layer set lock



```text
Usage: bangs studio paint layer set lock [--target TARGET] [--id <number>] [--all] [--position] [--pixels] [--transparency]
Access: [write]
Set any of all, position, pixels and transparency locks on the specified or active layer. At least one boolean flag is required; omitted flags are unchanged and false unlocks.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --id  number — Layer ID; defaults to the active layer.
  --all  boolean  (--no-all sets false) — Set the full layer lock.
  --position  boolean  (--no-position sets false) — Lock layer position and transforms.
  --pixels  boolean  (--no-pixels sets false) — Lock edits to pixel content.
  --transparency  boolean  (--no-transparency sets false) — Preserve existing transparency during painting; clearing and erasing are blocked.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint layer set opacity



```text
Usage: bangs studio paint layer set opacity [--target TARGET] [--id <number>] --opacity <number>
Access: [write]
Set opacity on the specified layer, or the active layer when ID is omitted.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --id  number — id
  --opacity  number; required — opacity
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio paint layer set opacity OPACITY
```



## bangs studio paint layer set position



```text
Usage: bangs studio paint layer set position [--target TARGET] [--id <number>] --x <number> --y <number>
Access: [write]
Set exact canvas X/Y position on the specified layer, or the active layer when ID is omitted.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --id  number — id
  --x  number; required — x
  --y  number; required — y
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint layer set rotation



```text
Usage: bangs studio paint layer set rotation [--target TARGET] [--id <number>] --angle <number>
Access: [write]
Set rotation angle on the specified layer, or the active layer when ID is omitted.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --id  number — id
  --angle  number; required — angle
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio paint layer set rotation ANGLE
```



## bangs studio paint layer set size



```text
Usage: bangs studio paint layer set size [--target TARGET] [--id <number>] --width <number> --height <number>
Access: [write]
Set exact width and height on the specified layer, or the active layer when ID is omitted.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --id  number — id
  --width  number; required — width
  --height  number; required — height
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint layer set visibility



```text
Usage: bangs studio paint layer set visibility [--target TARGET] [--id <number>] --visible
Access: [write]
Set visibility on the specified layer, or the active layer when ID is omitted.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --id  number — id
  --visible  boolean; required  (--no-visible sets false) — visible
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint layer transform detach



```text
Usage: bangs studio paint layer transform detach [--target TARGET] [--id <number>]
Access: [write]
Remove the editable source and keep the current pixels, position, mask and layer style. Undo restores the editable source.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --id  number — Layer ID; defaults to the active layer.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint layer transform info



```text
Usage: bangs studio paint layer transform info [--target TARGET] [--id <number>]
Access: [read]
Read retained-source dimensions, mode, control points and result bounds without changing the document.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --id  number — Layer ID; defaults to the active layer.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint layer transform source get



```text
Usage: bangs studio paint layer transform source get [--target TARGET] [--id <number>]
Access: [read]
Return a self-contained copy of the retained layered source document. Layer edits on the returned object do not modify the editor.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --id  number — Layer ID; defaults to the active layer.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio paint layer transform source set



```text
Usage: bangs studio paint layer transform source set [--target TARGET] [--id <number>] --document <json>
Access: [write]
Validate a layered source document, regenerate from the saved control points, and update the same result layer in one undoable edit. Original hidden layers are not changed.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --id  number — Layer ID; defaults to the active layer.
  --document  object; required — Complete layered source object with info, layers and embedded image data; obtain with layer transform source get.
  --json <object>  Use one JSON object instead of individual function arguments.
```
