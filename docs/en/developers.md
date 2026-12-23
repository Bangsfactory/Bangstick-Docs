# Register a local app for testing

Create a small app in a new workspace folder. Replace APP_PATH and choose an unused lowercase ID. The example uses demo-notes.

## Start with validation

```bash
bangs app init "APP_PATH" --id demo-notes --title "Demo Notes"
bangs app validate "APP_PATH"
```

Check the manifest, scripts and declared actions. Validation inspects the package without executing its handlers. For an existing project, skip init and validate the folder directly.

## Register the checked manifest

Registration changes your local catalog. Continue only if this is the intended folder.

```bash
bangs app register local "APP_PATH" --manifest
bangs demo-notes --help
bangs demo-notes cmd list
```

Use the registered ID to inspect its functions and follow the names printed by your build. Test read-only behavior and error handling before adding writes. Local registration does not publish the package in AppHub.

## Design commands for agents

Give each operation a short purpose, input constraints, access level and a way to read back the result. Include a clear cancellation state and a lookup command for long-running jobs.
