# Your first task in Bangstick

Find a sentence in a PDF and verify it on the original page. This exercise uses a document you choose and leaves it unchanged.

## Set up the workspace

Download the Windows application from [bangstick.space](https://bangstick.space/). Open Bangstick and choose a language in Initial Setup. Configure the provider, CLI agent or local model you plan to use in Settings. Use a document you can share with the selected provider.

## Ask in plain language

Open Studio, choose a PDF and bring its tab to the front. In the agent panel, try this request.

> Find “warranty” in the open PDF. Give me the page number, a short quote and the expiration period. If the text is missing, say so.

Check the printed page against the viewer’s page number. A cover page can make them different.

## Try the same task from an agent

Inside a connected Bangstick shell, discover the apps and current targets first. Standard system terminals may not have the managed command bridge.

```bash
bangs app list
bangs ps
```

Replace TARGET below with the exact Studio target returned above. Keep the same tab active.

```bash
bangs studio pdf info --target TARGET
bangs studio pdf search --target TARGET --query 'warranty' --limit 5
```

Use a matching page number in the [PDF guide](guides/pdf.md). If the app does not appear, confirm the file opened in Studio and repeat the target check. A scanned page may require visual review.

## Continue

[Browse the apps](apps.md) · [Read the agent guide](agents.md) · [Explore commands](commands.md)
