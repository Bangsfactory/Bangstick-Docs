# Browser

Open a site, list its tabs, then inspect the chosen tab. Read the page title and URL again after navigation. Bookmarks persist beyond a session.

> Find the official site in my open tabs and tell me the page title.

## Find it

Workspace · `browser` · `1.0.0`

Check the installed app and its available functions.

```bash
bangs browser --help
bangs open 'Browser'
```



## Try a workflow

[Check the correct browser tab before acting](../guides/browser.md)

## Related shell tools

[`bangs open`](../shell/open.md) · [`bangs inspect`](../shell/inspect.md) · [`bangs act`](../shell/act.md)

## Command reference · 15



| Command | Access | Purpose |
| --- | --- | --- |
| [`browser activate-tab`](../../../reference/browser.md#bangs-browser-activate-tab) | write | Activate the exact target returned by list-tabs, regardless of its window. |
| [`browser add-bookmark`](../../../reference/browser.md#bangs-browser-add-bookmark) | write | Bookmark the current page by default, or an optional absolute HTTP or HTTPS URL and title. |
| [`browser back`](../../../reference/browser.md#bangs-browser-back) | write | Go back in the current tab's history. |
| [`browser close-tab`](../../../reference/browser.md#bangs-browser-close-tab) | write | Close an exact Browser target. Closing the last page also closes its empty window. |
| [`browser forward`](../../../reference/browser.md#bangs-browser-forward) | write | Go forward in the current tab's history. |
| [`browser get-page-info`](../../../reference/browser.md#bangs-browser-get-page-info) | read | Return the Browser's current URL and page title. |
| [`browser list-bookmarks`](../../../reference/browser.md#bangs-browser-list-bookmarks) | read | Return bookmarks with a 1-based index, title, URL, and stable bookmark reference. |
| [`browser list-tabs`](../../../reference/browser.md#bangs-browser-list-tabs) | read | List Browser pages with their fixed target, window, title, URL and active state. Use the same target for inspect, capture, input… |
| [`browser move-tab`](../../../reference/browser.md#bangs-browser-move-tab) | write | Move a Browser target into another target's window; omit destination to detach into a new window. The page and target are… |
| [`browser navigate`](../../../reference/browser.md#bangs-browser-navigate) | write | Navigate the Browser to an absolute HTTP or HTTPS URL. |
| [`browser new-tab`](../../../reference/browser.md#bangs-browser-new-tab) | write | Open a new Browser tab. Optionally supply an absolute HTTP or HTTPS URL. |
| [`browser open-bookmark`](../../../reference/browser.md#bangs-browser-open-bookmark) | write | Open a bookmark by its 1-based index, exact title, URL, or ref returned by listBookmarks. |
| [`browser reload`](../../../reference/browser.md#bangs-browser-reload) | write | Reload the current tab. |
| [`browser remove-bookmark`](../../../reference/browser.md#bangs-browser-remove-bookmark) | write | Remove the current page's bookmark by default, or a bookmark by URL. |
| [`browser search`](../../../reference/browser.md#bangs-browser-search) | write | Search the web or YouTube. Use site 'youtube' for a YouTube search; omit it for a web search. |
