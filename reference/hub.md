# hub · Bangstick CLI

[All commands](../docs/en/commands.md) · [한국어](../docs/ko/commands.md)

The blocks below describe syntax. Replace placeholders and check the installed help before running a command.


## bangs hub



```text
Usage: bangs hub <command>
Search the public AppHub store, inspect app details and releases, and install a selected release locally. Use bangs app list for already-installed apps and bangs APP_ID --help for their functions. Does not publish apps.
Commands:
  draft       Prepare private AppHub drafts for the signed-in account. Discover commands with `bangs hub draft --help` and request shapes with `bangs hub draft schema`. For wallpaper apps, include 'wallpaper' in request.categoryTags (create) and content.metadata.categoryTags (save); installed local web apps then appear in Desktop > Background without automatic activation. Inspect revisions before saving/uploading; reuse operation IDs only with identical inputs. Download the completed cloudCopy.revision with draft download; register its returned path with bangs app register package. Publishing, public edits, and deletion remain user actions in AppHub.
- `bangs hub info "APP-ID"` — Show a public AppHub application's details, available releases and installation requirements by app ID. Does not open or operate the app.
- `bangs hub install "APP-ID"` — Install a public app locally without opening it. Read hub info first: URL/Bangs apps require --release with the current surface release ID. Connector-only apps omit --release and still require local credentials/permissions.
- `bangs hub search "QUERY"` — Search new applications in the public AppHub store by name, category or purpose. Returns installable app listings, not functions of already-installed apps.
```



## bangs hub draft



```text
Usage: bangs hub draft <command>
Prepare private AppHub drafts for the signed-in account. Discover commands with `bangs hub draft --help` and request shapes with `bangs hub draft schema`. For wallpaper apps, include 'wallpaper' in request.categoryTags (create) and content.metadata.categoryTags (save); installed local web apps then appear in Desktop > Background without automatic activation. Inspect revisions before saving/uploading; reuse operation IDs only with identical inputs. Download the completed cloudCopy.revision with draft download; register its returned path with bangs app register package. Publishing, public edits, and deletion remain user actions in AppHub.
Commands:
- `bangs hub draft create --request 'JSON' --operation-id "OPERATION-ID" --catalog-revision N` — Allocate an unpublished identity with a fixed operation ID and catalog revision. --local-app-id infers surfaceKind bangs; otherwise request.surfaceKind is required. Use request.categoryTags for tags. Include 'wallpaper' in categoryTags for an installed local HTML/CSS/JS app to appear in Desktop right-click > Background. This does not activate the background or grant extra permissions; URL-only and external apps are not supported.
- `bangs hub draft download "APP-ID" --cloud-revision N` — Download the exact completed cloudCopy.revision to a new managed .bangs file. Does not install or publish. Use download.path with bangs app register package.
- `bangs hub draft link "APP-ID" --local-app-id "LOCAL-APP-ID"` — Explicitly link a local source to an owned Bangs app identity for this account/server.
- `bangs hub draft list` — List your private Home catalog summaries and revision; follow nextCursor with --cursor, then use show for full drafts.
- `bangs hub draft owned` — List your app identities, including identities without a saved draft (create recovery).
- `bangs hub draft save "APP-ID" --expected-revision N --operation-id "OPERATION-ID" --catalog-revision N --content 'JSON'` — Replace full private draft content at a fixed catalog revision; first draft save uses expected_revision 0. Use content.metadata.categoryTags for tags. Include 'wallpaper' in categoryTags for an installed local HTML/CSS/JS app to appear in Desktop right-click > Background. This does not activate the background or grant extra permissions; URL-only and external apps are not supported.
- `bangs hub draft schema` — Show JSON schemas generated from the server request contracts; no login required.
- `bangs hub draft show "APP-ID"` — Read a private draft and its current revision; content can be reused by save.
- `bangs hub draft source "LOCAL-APP-ID"` — Read the account/server-specific source link, or null when not linked.
- `bangs hub draft upload "APP-ID" --local-app-id "LOCAL-APP-ID" --expected-revision N --operation-id "OPERATION-ID" --catalog-revision N` — Snapshot and upload a linked source; Home assigns the version automatically. Save user-confirmed distribution rights, YouTube promoMedia and icon {source: uploaded, pngBase64: static PNG up to 256x256/64 KiB} first. Reuse identical request values on retry. Does not publish.
```



## bangs hub draft create



```text
Usage: bangs hub draft create --request JSON [--local-app-id LOCAL-APP-ID] --operation-id OPERATION-ID --catalog-revision N [--json JSON]
Allocate an unpublished identity with a fixed operation ID and catalog revision. --local-app-id infers surfaceKind bangs; otherwise request.surfaceKind is required. Use request.categoryTags for tags. Include 'wallpaper' in categoryTags for an installed local HTML/CSS/JS app to appear in Desktop right-click > Background. This does not activate the background or grant extra permissions; URL-only and external apps are not supported.
Options:
  --request JSON  Create request JSON; run bangs hub draft schema for the server contract. request.categoryTags: Include 'wallpaper' in categoryTags for an installed local HTML/CSS/JS app to appear in Desktop right-click > Background. This does not activate the background or grant extra permissions; URL-only and external apps are not supported.
  --local-app-id LOCAL-APP-ID  Registered editable local HTML app ID, from bangs app list.
  --operation-id OPERATION-ID  Stable 8-64 character ID; reuse with identical inputs for save/upload recovery.
  --catalog-revision N  >= 0  Exact Home catalog_revision from owned/list. Reuse unchanged with the same operation_id on retry.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs hub draft download



```text
Usage: bangs hub draft download APP-ID --cloud-revision N [--json JSON]
Download the exact completed cloudCopy.revision to a new managed .bangs file. Does not install or publish. Use download.path with bangs app register package.
Arguments:
  APP-ID  Server AppHub ID returned by create/owned; not the local app ID.
Options:
  --app-id APP-ID  Server AppHub ID returned by create/owned; not the local app ID.
  --cloud-revision N  >= 1  Completed cloudCopy.revision from draft show, not the editing draft revision.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs hub draft link



```text
Usage: bangs hub draft link APP-ID --local-app-id LOCAL-APP-ID [--json JSON]
Explicitly link a local source to an owned Bangs app identity for this account/server.
Arguments:
  APP-ID  Server AppHub ID returned by create/owned; not the local app ID.
Options:
  --app-id APP-ID  Server AppHub ID returned by create/owned; not the local app ID.
  --local-app-id LOCAL-APP-ID  Registered editable local HTML app ID, from bangs app list.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs hub draft list



```text
Usage: bangs hub draft list [--cursor CURSOR] [--limit N] [--json JSON]
List your private Home catalog summaries and revision; follow nextCursor with --cursor, then use show for full drafts.
Options:
  --cursor CURSOR  Opaque nextCursor from the preceding draft list.
  --limit N  1..20
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs hub draft owned



```text
Usage: bangs hub draft owned [--json JSON]
List your app identities, including identities without a saved draft (create recovery).
Options:
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs hub draft save



```text
Usage: bangs hub draft save APP-ID --expected-revision N --operation-id OPERATION-ID --catalog-revision N --content JSON [--json JSON]
Replace full private draft content at a fixed catalog revision; first draft save uses expected_revision 0. Use content.metadata.categoryTags for tags. Include 'wallpaper' in categoryTags for an installed local HTML/CSS/JS app to appear in Desktop right-click > Background. This does not activate the background or grant extra permissions; URL-only and external apps are not supported.
Arguments:
  APP-ID  Server AppHub ID returned by create/owned; not the local app ID.
Options:
  --app-id APP-ID  Server AppHub ID returned by create/owned; not the local app ID.
  --expected-revision N  >= 0  Exact observed draft revision; 0 only for the first save.
  --operation-id OPERATION-ID  Stable 8-64 character ID; reuse with identical inputs for save/upload recovery.
  --catalog-revision N  >= 0  Exact Home catalog_revision from owned/list. Reuse unchanged with the same operation_id on retry.
  --content JSON  Complete content JSON from draft show/schema. Distribution version is server-managed; other omitted optional fields reset to defaults. content.metadata.categoryTags: Include 'wallpaper' in categoryTags for an installed local HTML/CSS/JS app to appear in Desktop right-click > Background. This does not activate the background or grant extra permissions; URL-only and external apps are not supported.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs hub draft schema



```text
Usage: bangs hub draft schema [--json JSON]
Show JSON schemas generated from the server request contracts; no login required.
Options:
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs hub draft show



```text
Usage: bangs hub draft show APP-ID [--json JSON]
Read a private draft and its current revision; content can be reused by save.
Arguments:
  APP-ID  Server AppHub ID returned by create/owned; not the local app ID.
Options:
  --app-id APP-ID  Server AppHub ID returned by create/owned; not the local app ID.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs hub draft source



```text
Usage: bangs hub draft source LOCAL-APP-ID [--json JSON]
Read the account/server-specific source link, or null when not linked.
Arguments:
  LOCAL-APP-ID  Registered editable local HTML app ID, from bangs app list.
Options:
  --local-app-id LOCAL-APP-ID  Registered editable local HTML app ID, from bangs app list.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs hub draft upload



```text
Usage: bangs hub draft upload APP-ID --local-app-id LOCAL-APP-ID --expected-revision N --operation-id OPERATION-ID --catalog-revision N [--json JSON]
Snapshot and upload a linked source; Home assigns the version automatically. Save user-confirmed distribution rights, YouTube promoMedia and icon {source: uploaded, pngBase64: static PNG up to 256x256/64 KiB} first. Reuse identical request values on retry. Does not publish.
Arguments:
  APP-ID  Server AppHub ID returned by create/owned; not the local app ID.
Options:
  --app-id APP-ID  Server AppHub ID returned by create/owned; not the local app ID.
  --local-app-id LOCAL-APP-ID  Registered editable local HTML app ID, from bangs app list.
  --expected-revision N  >= 0  Exact observed draft revision; 0 only for the first save.
  --operation-id OPERATION-ID  Stable 8-64 character ID; reuse with identical inputs for save/upload recovery.
  --catalog-revision N  >= 0  Exact Home catalog_revision from owned/list. Reuse unchanged with the same operation_id on retry.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs hub info



```text
Usage: bangs hub info APP-ID [--json JSON]
Show a public AppHub application's details, available releases and installation requirements by app ID. Does not open or operate the app.
Arguments:
  APP-ID  Stable global AppHub app id.
Options:
  --app-id APP-ID  Stable global AppHub app id.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs hub install



```text
Usage: bangs hub install APP-ID [--release RELEASE] [--adopt-local] [--json JSON]
Install a public app locally without opening it. Read hub info first: URL/Bangs apps require --release with the current surface release ID. Connector-only apps omit --release and still require local credentials/permissions.
Arguments:
  APP-ID  Stable global AppHub app id.
Options:
  --app-id APP-ID  Stable global AppHub app id.
  --release RELEASE  Exact current surface release ID from hub info. Installation fails if it changed; this is not a version string.
  --adopt-local  Explicitly adopt an existing local screenless connector as this official URL app. Requires --release; preserves local MCP settings and does not authorize or launch anything.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs hub search



```text
Usage: bangs hub search QUERY [--owner-handle OWNER-HANDLE] [--surface-kind SURFACE-KIND] [--sort SORT] [--cursor CURSOR] [--limit N] [--json JSON]
Search new applications in the public AppHub store by name, category or purpose. Returns installable app listings, not functions of already-installed apps.
Arguments:
  QUERY  App name, summary, or category tag in the local public index. Read hub info for current Connector capabilities.
Options:
  --query QUERY  App name, summary, or category tag in the local public index. Read hub info for current Connector capabilities.
  --owner, --owner-handle OWNER-HANDLE  Optional creator handle.
  --surface, --surface-kind SURFACE-KIND  all|none|url|bangs
  --sort SORT  recent|popular
  --cursor CURSOR  Opaque cursor returned by a previous search.
  -n, --limit N  1..100  Maximum results; defaults to 24.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```
