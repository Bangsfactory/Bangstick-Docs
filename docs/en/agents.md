# Using Bangstick from an agent

Use this guide in a Bangstick-managed shell or through a connected desktop bridge. Reading a document does not establish a connection or grant permission to act.

## Find a capability

For an offline search, clone this repository and run the lookup in its root using Node.js. The index is local. No model connection is required for lookup.

```bash
node scripts/lookup.mjs "subtitle shift"
node scripts/lookup.mjs --exact "bangs studio media subtitle shift"
```

Inside Bangstick, obtain the live command structure. Use the application ID printed by the current installation. A natural-language tool search returns a limited selection.

```bash
bangs --help
bangs app list
bangs search tool "bangs studio media subtitle shift"
bangs studio media subtitle shift --help
```

The exact installed help takes precedence over this snapshot. Some services require sign-in. If no direct function appears, use the app’s UI or a related shell command from the [app directory](apps.md).

## Identify the document

Replace TARGET with an ID from the current session. Check the title, mode, selected tab and unsaved changes. Discard temporary action IDs after navigation. Never copy example IDs into a live operation.

```bash
bangs ps
bangs inspect --target TARGET --query "Open"
```

## Complete a task

1. Read the current state. Confirm the affected document, track, cell range or account.
2. Use the narrowest available command. Review overwrites, costs, uploads and messages with the user when needed.
3. Check the response. Keep the operation ID for a queued job and use its matching status command.
4. Read back the affected state or inspect the output file. If the operation times out, check for completion before another write.
5. Report the output location, what changed and what remains unverified.

## Index format

Look up the exact command in [capabilities.json](../../capabilities.json). The reference field points to the repository. The markdown field is a path relative to a built documentation site. Access labels are supplied by the app. The value unspecified means you need to check the command’s effects. Group topics can contain multiple operations.
