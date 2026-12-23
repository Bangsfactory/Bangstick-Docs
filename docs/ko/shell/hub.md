# bangs hub

AppHub 검색·배포 버전 조회·설치·비공개 초안을 관리합니다. 게시자와 버전부터 확인하세요.

```bash
bangs hub --help
```



## 명령어 상세



| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`hub`](../../../reference/hub.md#bangs-hub) | 도움말 확인 | Search the public AppHub store, inspect app details and releases, and install a selected release locally. Use bangs app list for… |
| [`hub draft`](../../../reference/hub.md#bangs-hub-draft) | 도움말 확인 | Prepare private AppHub drafts for the signed-in account. Discover commands with 'bangs hub draft --help' and request shapes with… |
| [`hub draft create`](../../../reference/hub.md#bangs-hub-draft-create) | 도움말 확인 | Allocate an unpublished identity with a fixed operation ID and catalog revision. --local-app-id infers surfaceKind bangs;… |
| [`hub draft download`](../../../reference/hub.md#bangs-hub-draft-download) | 도움말 확인 | Download the exact completed cloudCopy.revision to a new managed .bangs file. Does not install or publish. Use download.path… |
| [`hub draft link`](../../../reference/hub.md#bangs-hub-draft-link) | 도움말 확인 | Explicitly link a local source to an owned Bangs app identity for this account/server. |
| [`hub draft list`](../../../reference/hub.md#bangs-hub-draft-list) | 도움말 확인 | List your private Home catalog summaries and revision; follow nextCursor with --cursor, then use show for full drafts. |
| [`hub draft owned`](../../../reference/hub.md#bangs-hub-draft-owned) | 도움말 확인 | List your app identities, including identities without a saved draft (create recovery). |
| [`hub draft save`](../../../reference/hub.md#bangs-hub-draft-save) | 도움말 확인 | Replace full private draft content at a fixed catalog revision; first draft save uses expected_revision 0. Use… |
| [`hub draft schema`](../../../reference/hub.md#bangs-hub-draft-schema) | 도움말 확인 | Show JSON schemas generated from the server request contracts; no login required. |
| [`hub draft show`](../../../reference/hub.md#bangs-hub-draft-show) | 도움말 확인 | Read a private draft and its current revision; content can be reused by save. |
| [`hub draft source`](../../../reference/hub.md#bangs-hub-draft-source) | 도움말 확인 | Read the account/server-specific source link, or null when not linked. |
| [`hub draft upload`](../../../reference/hub.md#bangs-hub-draft-upload) | 도움말 확인 | Snapshot and upload a linked source; Home assigns the version automatically. Save user-confirmed distribution rights, YouTube… |
| [`hub info`](../../../reference/hub.md#bangs-hub-info) | 도움말 확인 | Show a public AppHub application's details, available releases and installation requirements by app ID. Does not open or operate… |
| [`hub install`](../../../reference/hub.md#bangs-hub-install) | 도움말 확인 | Install a public app locally without opening it. Read hub info first: URL/Bangs apps require --release with the current surface… |
| [`hub search`](../../../reference/hub.md#bangs-hub-search) | 도움말 확인 | Search new applications in the public AppHub store by name, category or purpose. Returns installable app listings, not functions… |
