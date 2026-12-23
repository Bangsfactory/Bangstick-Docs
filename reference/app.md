# app · Bangstick CLI

[All commands](../docs/en/commands.md) · [한국어](../docs/ko/commands.md)

The blocks below describe syntax. Replace placeholders and check the installed help before running a command.


## bangs app



```text
Usage: bangs app <command>
List installed apps; create and validate HTML app projects; register a local folder, .bangs package, website or external program. Local registration does not publish to AppHub. Register a downloaded .bangs archive with `bangs app register package PATH`. For app management and functions, use `bangs APP_ID --help`; for command definitions, use `bangs APP_ID cmd --help`. Replace APP_ID with the exact registered ID. Read help before using unfamiliar commands; do not invent syntax.
Commands:
  init        Create a local HTML app with a callable document info example in a NEW directory. Does not overwrite or register an app.
  list        List installed and registered applications with their app IDs, descriptions and help commands; not running windows or public store search.
  register    Register local|url|external with --id/--title or a local --manifest. Register package PATH.bangs using its embedded identity and commands, without options, overwrite or automatic execution. For wallpaper packages, include 'wallpaper' in package.json tags (or desktop.tags). Installed local web packages then appear in Desktop right-click > Background; registration does not activate the background. URL-only and external apps are not wallpaper apps.
  validate    Check package metadata, entry scripts and declared actions without executing code or changing registration. Runtime handlers remain unverified.
```



## bangs app init



```text
Usage: bangs app init PATH --id APP_ID [--title TITLE]
Create a local HTML app with a callable document info example in a NEW directory. Does not overwrite or register an app.
Arguments:
  PATH
Options:
  --id APP_ID
  --title TITLE
```



## bangs app list



```text
Usage: bangs app list [--kind KIND] [--limit N] [--offset N] [--json]
List installed and registered applications with their app IDs, descriptions and help commands; not running windows or public store search.
Options:
  --kind KIND  local|url|external  Filter registered applications by their source kind.
  --limit N  >= 1  Maximum applications to return in this page.
  --offset N  >= 0  Skip this many applications before returning the page; starts at 0.
  --json  Return the application list as structured JSON.
```



## bangs app register



```text
Usage: bangs app register local|url|external|package SOURCE [--id APP_ID] [--title TITLE] [--manifest] [--single] [--multi] [--run] [--entry PATH] [--icon PATH] [--version VERSION] [--width N] [--height N] [--scope SCOPE] [--profile PROFILE] [--platform PLATFORM] [--launch KIND] [--cwd PATH] [--args CSV] [--caps CSV] [--platforms CSV] [--files CSV]
Register local|url|external with --id/--title or a local --manifest. Register package PATH.bangs using its embedded identity and commands, without options, overwrite or automatic execution. For wallpaper packages, include 'wallpaper' in package.json tags (or desktop.tags). Installed local web packages then appear in Desktop right-click > Background; registration does not activate the background. URL-only and external apps are not wallpaper apps.
Arguments:
  local|url|external|package
  SOURCE
Options:
  --id APP_ID
  --title TITLE
  --manifest
  --single
  --multi
  --run
  --entry PATH
  --icon PATH
  --version VERSION
  --width N  320..8192
  --height N  240..8192
  --scope SCOPE  installed|session
  --profile PROFILE  isolated|ephemeral|browser
  --platform PLATFORM
  --launch KIND  executable|package|uri
  --cwd PATH
  --args CSV
  --caps CSV
  --platforms CSV
  --files CSV
```



## bangs app validate



```text
Usage: bangs app validate PATH
Check package metadata, entry scripts and declared actions without executing code or changing registration. Runtime handlers remain unverified.
Arguments:
  PATH
```
