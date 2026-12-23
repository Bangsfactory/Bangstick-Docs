# bangs desktop

Inspect or change desktop spacing, grid and labels. Check the layout revision before changing it.

```bash
bangs desktop --help
```



## Reference



| Command | Access | Purpose |
| --- | --- | --- |
| [`desktop`](../../../reference/desktop.md#bangs-desktop) | See help | Read or change desktop icon spacing, grid layout and labels; reset or undo layout settings. Changes persist across restarts;… |
| [`desktop get`](../../../reference/desktop.md#bangs-desktop-get) | See help | Read current settings, supported fields, saved themes and the revision before editing. |
| [`desktop reset`](../../../reference/desktop.md#bangs-desktop-reset) | See help | Reset this section only; never delete desktop files. User-locked fields are protected. |
| [`desktop set`](../../../reference/desktop.md#bangs-desktop-set) | See help | Apply a partial JSON object from --patch or --path (managed Desktop JSON file). Read get first. Validates and durably saves;… |
| [`desktop undo`](../../../reference/desktop.md#bangs-desktop-undo) | See help | Restore the previous settings in this section without touching files or the other section. |
