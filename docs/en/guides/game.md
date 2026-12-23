# Diagnose a game project before a build

Inspect the project package and isolate a missing file or invalid import before exporting.

> Check this game for build blockers. Give me the first failing path and explain what needs to change.

Open the project in Game and use its exact target. Validate the current project and keep the first specific error.

```bash
bangs game project info --target TARGET
bangs game project validate --target TARGET --syntax
```

Check the package entry, assets and module paths with matching letter case. For an already running game, use the logs to distinguish a load failure from a later gameplay error.

```bash
bangs game runtime logs --target TARGET --limit 20
```

After fixing the cause, repeat validation. A clean check still needs a play test on the intended platform.
