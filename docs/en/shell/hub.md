# bangs hub

Search AppHub, inspect releases, install apps and manage private drafts. Check publisher and version first.

```bash
bangs hub --help
```



## Reference



| Command | Access | Purpose |
| --- | --- | --- |
| [`hub`](../../../reference/hub.md#bangs-hub) | See help | Search the public AppHub store, inspect app details and releases, and install a selected release locally. Use bangs app list for… |
| [`hub draft`](../../../reference/hub.md#bangs-hub-draft) | See help | Prepare private AppHub drafts for the signed-in account. Discover commands with 'bangs hub draft --help' and request shapes with… |
| [`hub draft create`](../../../reference/hub.md#bangs-hub-draft-create) | See help | Allocate an unpublished identity with a fixed operation ID and catalog revision. --local-app-id infers surfaceKind bangs;… |
| [`hub draft download`](../../../reference/hub.md#bangs-hub-draft-download) | See help | Download the exact completed cloudCopy.revision to a new managed .bangs file. Does not install or publish. Use download.path… |
| [`hub draft link`](../../../reference/hub.md#bangs-hub-draft-link) | See help | Explicitly link a local source to an owned Bangs app identity for this account/server. |
| [`hub draft list`](../../../reference/hub.md#bangs-hub-draft-list) | See help | List your private Home catalog summaries and revision; follow nextCursor with --cursor, then use show for full drafts. |
| [`hub draft owned`](../../../reference/hub.md#bangs-hub-draft-owned) | See help | List your app identities, including identities without a saved draft (create recovery). |
| [`hub draft save`](../../../reference/hub.md#bangs-hub-draft-save) | See help | Replace full private draft content at a fixed catalog revision; first draft save uses expected_revision 0. Use… |
| [`hub draft schema`](../../../reference/hub.md#bangs-hub-draft-schema) | See help | Show JSON schemas generated from the server request contracts; no login required. |
| [`hub draft show`](../../../reference/hub.md#bangs-hub-draft-show) | See help | Read a private draft and its current revision; content can be reused by save. |
| [`hub draft source`](../../../reference/hub.md#bangs-hub-draft-source) | See help | Read the account/server-specific source link, or null when not linked. |
| [`hub draft upload`](../../../reference/hub.md#bangs-hub-draft-upload) | See help | Snapshot and upload a linked source; Home assigns the version automatically. Save user-confirmed distribution rights, YouTube… |
| [`hub info`](../../../reference/hub.md#bangs-hub-info) | See help | Show a public AppHub application's details, available releases and installation requirements by app ID. Does not open or operate… |
| [`hub install`](../../../reference/hub.md#bangs-hub-install) | See help | Install a public app locally without opening it. Read hub info first: URL/Bangs apps require --release with the current surface… |
| [`hub search`](../../../reference/hub.md#bangs-hub-search) | See help | Search new applications in the public AppHub store by name, category or purpose. Returns installable app listings, not functions… |
