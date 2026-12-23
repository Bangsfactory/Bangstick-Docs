# theme · Bangstick CLI

[All commands](../docs/en/commands.md) · [한국어](../docs/ko/commands.md)

The blocks below describe syntax. Replace placeholders and check the installed help before running a command.


## bangs theme



```text
Usage: bangs theme <command>
Read or change visual theme colors, fonts, materials and wallpaper; wallpaper --app selects an installed wallpaper-tagged app, import-html registers and applies a single-file HTML background. Apply or save themes, reset or undo changes. Read bangs theme get before editing, then capture Desktop to verify. Never edit shell source or inject shell CSS.
Commands:
- `bangs theme apply --expected-revision N` — Load a design with --style basic|classic|retro|glossy|soft and optional --mode light|warm-light|dark|deep-dark|contrast (defaults to current mode), OR --name for a saved theme or mode alias. Saved names take priority over new mode aliases; use --style plus --mode for an unambiguous built-in choice. Loads colors, fonts, materials and wallpaper; icon layout is unchanged. Mode aliases keep the current style. User locks remain in effect.
- `bangs theme get` — Read current settings, supported fields, saved themes and the revision before editing.
- `bangs theme import-html --path "PATH" --expected-revision N` — Copy one HTML/HTM wallpaper file (up to 4 MiB, inline CSS/JavaScript) from --path into managed wallpaper storage and immediately apply it. The source is kept. HTML clicks are allowed; desktop icons, window dragging, file drops and right-click menus take priority. External resources are blocked. Read get first for --expected-revision. Use theme undo to restore the previous background.
- `bangs theme reset --expected-revision N` — Reset this section only; never delete desktop files. User-locked fields are protected.
- `bangs theme save --name "NAME" --expected-revision N` — Save the current theme under a name, optionally applying --patch or --path in the same atomic save. An existing name is overwritten; icon positions are not included.
- `bangs theme set --expected-revision N` — Apply a partial JSON object from --patch or --path (managed Desktop JSON file). Read get first. Validates and durably saves; capture Desktop to verify appearance.
- `bangs theme undo --expected-revision N` — Restore the previous settings in this section without touching files or the other section.
- `bangs theme wallpaper --app "APP" --expected-revision N` — Select an enabled installed local background app with --app APP_ID. The app must have the wallpaper tag; find its ID with bangs app list. Applies immediately without launching an app window or granting permissions. Read theme get for --expected-revision; theme undo restores the previous background. Image backgrounds remain available through theme set and HTML files through theme import-html.
```



## bangs theme apply



```text
Usage: bangs theme apply [--style STYLE] [--mode MODE] [--name NAME] --expected-revision N [--json JSON]
Load a design with --style basic|classic|retro|glossy|soft and optional --mode light|warm-light|dark|deep-dark|contrast (defaults to current mode), OR --name for a saved theme or mode alias. Saved names take priority over new mode aliases; use --style plus --mode for an unambiguous built-in choice. Loads colors, fonts, materials and wallpaper; icon layout is unchanged. Mode aliases keep the current style. User locks remain in effect.
Options:
  --style STYLE  basic|classic|retro|glossy|soft
  --mode MODE  light|warm-light|dark|deep-dark|contrast
  --name NAME
  --expected-revision N  >= 0
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs theme get



```text
Usage: bangs theme get [--json JSON]
Read current settings, supported fields, saved themes and the revision before editing.
Options:
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs theme import-html



```text
Usage: bangs theme import-html --path PATH --expected-revision N [--json JSON]
Copy one HTML/HTM wallpaper file (up to 4 MiB, inline CSS/JavaScript) from --path into managed wallpaper storage and immediately apply it. The source is kept. HTML clicks are allowed; desktop icons, window dragging, file drops and right-click menus take priority. External resources are blocked. Read get first for --expected-revision. Use theme undo to restore the previous background.
Options:
  --path PATH  For set/save: JSON under /Users/Desktop or ~/Desktop, exclusive with --patch. For import-html: an HTML/HTM file under /Users or ~/ (for example ~/Desktop/background.html).
  --expected-revision N  >= 0
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs theme reset



```text
Usage: bangs theme reset --expected-revision N [--json JSON]
Reset this section only; never delete desktop files. User-locked fields are protected.
Options:
  --expected-revision N  >= 0
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs theme save



```text
Usage: bangs theme save --name NAME [--patch JSON] [--path PATH] --expected-revision N [--json JSON]
Save the current theme under a name, optionally applying --patch or --path in the same atomic save. An existing name is overwritten; icon positions are not included.
Options:
  --name NAME
  --patch JSON  Partial settings object; field names and current values come from get.
  --path PATH  For set/save: JSON under /Users/Desktop or ~/Desktop, exclusive with --patch. For import-html: an HTML/HTM file under /Users or ~/ (for example ~/Desktop/background.html).
  --expected-revision N  >= 0
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs theme set



```text
Usage: bangs theme set [--patch JSON] [--path PATH] --expected-revision N [--json JSON]
Apply a partial JSON object from --patch or --path (managed Desktop JSON file). Read get first. Validates and durably saves; capture Desktop to verify appearance.
Options:
  --patch JSON  Partial settings object; field names and current values come from get.
  --path PATH  For set/save: JSON under /Users/Desktop or ~/Desktop, exclusive with --patch. For import-html: an HTML/HTM file under /Users or ~/ (for example ~/Desktop/background.html).
  --expected-revision N  >= 0
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs theme undo



```text
Usage: bangs theme undo --expected-revision N [--json JSON]
Restore the previous settings in this section without touching files or the other section.
Options:
  --expected-revision N  >= 0
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs theme wallpaper



```text
Usage: bangs theme wallpaper --app APP --expected-revision N [--json JSON]
Select an enabled installed local background app with --app APP_ID. The app must have the wallpaper tag; find its ID with bangs app list. Applies immediately without launching an app window or granting permissions. Read theme get for --expected-revision; theme undo restores the previous background. Image backgrounds remain available through theme set and HTML files through theme import-html.
Options:
  --app APP  Installed, enabled local app ID tagged wallpaper. Only for theme wallpaper; not a file path or URL.
  --expected-revision N  >= 0
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```
