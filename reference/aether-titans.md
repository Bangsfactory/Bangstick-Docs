# aether-titans · Bangstick CLI

[All commands](../docs/en/commands.md) · [한국어](../docs/ko/commands.md)

The blocks below describe syntax. Replace placeholders and check the installed help before running a command.


## bangs aether-titans doc info



```text
Usage: bangs aether-titans doc info [--target TARGET]
Access: [read]
Read application title and identity.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs aether-titans game status



```text
Usage: bangs aether-titans game status [--target TARGET]
Access: [read]
Read the current stage, enemy, gold, souls, DPS, tap damage, boss timer and prestige reward.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs aether-titans game tap



```text
Usage: bangs aether-titans game tap [--target TARGET]
Access: [write]
Tap the current monster one time using the player's current attack power.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```
