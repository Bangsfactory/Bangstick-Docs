# Maintaining the catalog

The repository contains a Windows help snapshot, short bilingual walkthroughs and a static documentation site. It contains no product source or live connection details.

## Build from a clean checkout

Use Node.js 24.14 or newer and npm. The lockfile pins dependencies.

```bash
npm ci
npm run build
npm run preview
```

Open the local URL with the printed base path. The default deployment path is `/Bangstick-Docs/`. To build for a different host, set DOCS_SITE to the origin and DOCS_BASE to its path prefix. For a root deployment set DOCS_BASE to an empty string.

## What to edit

| Source | Purpose |
| --- | --- |
| `docs/{en,ko}/guides/` | One task per pair of files, including the request, current state, command and result check |
| `docs/{en,ko}/start.md`, `agents.md`, `developers.md`, `changes.md` | Handwritten introductions, setup, scope and version notes |
| `data/apps.tsv` and `data/shell.tsv` | Reviewed public app IDs, user-facing descriptions, related tools and prompts |
| `data/registry.json` and `data/help.json` | Runtime versions, installed syntax, options, limitations and access labels |
| `scripts/catalog.mjs` | Snapshot date, keywords, guide mapping and reference grouping |
| `scripts/generate.mjs` | Markdown navigation, agent JSON, Starlight content and text endpoints |

Run `npm run generate` after editing. Do not hand-edit the generated app directory, shell topics, reference pages or indexes. Inspect removed entries and remove obsolete generated Markdown when a command group disappears. Commit both languages and the generated Markdown, `llms.txt` and `capabilities.json` together.

## Refresh from a release

1. Work from a clean branch in an authorized Bangstick-managed Bash session. Prefer a clean distribution profile. Review the app allowlist and current `bangs --help` first.
2. From the repository root run `source scripts/snapshot.sh`. This uses the active shell bridge and Python 3 to read help and app command definitions. It leaves raw staging data outside the repo. A new app requires review before inclusion. If a catalog exceeds the page size, collect and merge its pages before import.
3. Review the diff for personal actions, fixture apps, private paths, connection-specific names and secrets. Verify all new command examples in a disposable workspace. Keep raw logs and private files out of Git.
4. Update the snapshot date, release notes and counts. Run `npm run build` and inspect both languages. Use `node scripts/lookup.mjs --exact "bangs studio pdf search"` to test offline discovery.
5. Submit a pull request. The CI job validates example commands, local links and search artifacts. Main-branch builds deploy to GitHub Pages.

## Reporting an issue

Include the app version, a minimal reproducible example, expected behavior and actual result. Remove account details, real document names and tokens. Never paste an entire private log.
