# browser · Bangstick CLI

[All commands](../docs/en/commands.md) · [한국어](../docs/ko/commands.md)

The blocks below describe syntax. Replace placeholders and check the installed help before running a command.


## bangs browser activate-tab



```text
Usage: bangs browser activate-tab [--target TARGET] --tab <value>
Access: [write]
Activate the exact target returned by list-tabs, regardless of its window.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --tab  string; required — Exact Browser target from list-tabs or bangs ps.
  JSON field 'target' (via --json)  string — Exact Browser target. Required when multiple pages are open, except list-tabs or commands selecting a tab.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs browser activate-tab 'TAB'
```



## bangs browser add-bookmark



```text
Usage: bangs browser add-bookmark [--target TARGET] [--url <value>] [--title <value>]
Access: [write]
Bookmark the current page by default, or an optional absolute HTTP or HTTPS URL and title.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --url  string — Optional absolute HTTP or HTTPS URL.
  --title  string — Optional bookmark title.
  JSON field 'target' (via --json)  string — Exact Browser target. Required when multiple pages are open, except list-tabs or commands selecting a tab.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs browser back



```text
Usage: bangs browser back [--target TARGET]
Access: [write]
Go back in the current tab's history.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  JSON field 'target' (via --json)  string — Exact Browser target. Required when multiple pages are open, except list-tabs or commands selecting a tab.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs browser close-tab



```text
Usage: bangs browser close-tab [--target TARGET] --tab <value>
Access: [write]
Close an exact Browser target. Closing the last page also closes its empty window.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --tab  string; required — Exact Browser target from list-tabs or bangs ps.
  JSON field 'target' (via --json)  string — Exact Browser target. Required when multiple pages are open, except list-tabs or commands selecting a tab.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs browser close-tab 'TAB'
```



## bangs browser forward



```text
Usage: bangs browser forward [--target TARGET]
Access: [write]
Go forward in the current tab's history.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  JSON field 'target' (via --json)  string — Exact Browser target. Required when multiple pages are open, except list-tabs or commands selecting a tab.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs browser get-page-info



```text
Usage: bangs browser get-page-info [--target TARGET]
Access: [read]
Return the Browser's current URL and page title.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  JSON field 'target' (via --json)  string — Exact Browser target. Required when multiple pages are open, except list-tabs or commands selecting a tab.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs browser list-bookmarks



```text
Usage: bangs browser list-bookmarks [--target TARGET]
Access: [read]
Return bookmarks with a 1-based index, title, URL, and stable bookmark reference.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  JSON field 'target' (via --json)  string — Exact Browser target. Required when multiple pages are open, except list-tabs or commands selecting a tab.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs browser list-tabs



```text
Usage: bangs browser list-tabs [--target TARGET]
Access: [read]
List Browser pages with their fixed target, window, title, URL and active state. Use the same target for inspect, capture, input and act.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  JSON field 'target' (via --json)  string — Exact Browser target. Required when multiple pages are open, except list-tabs or commands selecting a tab.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs browser move-tab



```text
Usage: bangs browser move-tab [--target TARGET] --tab <value> [--destination <value>]
Access: [write]
Move a Browser target into another target's window; omit destination to detach into a new window. The page and target are preserved.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --tab  string; required — Exact Browser target to move.
  --destination  string — Exact Browser target in the destination window; omit for a new window.
  JSON field 'target' (via --json)  string — Exact Browser target. Required when multiple pages are open, except list-tabs or commands selecting a tab.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs browser move-tab 'TAB'
```



## bangs browser navigate



```text
Usage: bangs browser navigate [--target TARGET] --url <value>
Access: [write]
Navigate the Browser to an absolute HTTP or HTTPS URL.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --url  string; required — Absolute HTTP or HTTPS URL to open.
  JSON field 'target' (via --json)  string — Exact Browser target. Required when multiple pages are open, except list-tabs or commands selecting a tab.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs browser navigate 'URL'
```



## bangs browser new-tab



```text
Usage: bangs browser new-tab [--target TARGET] [--url <value>]
Access: [write]
Open a new Browser tab. Optionally supply an absolute HTTP or HTTPS URL.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --url  string — Optional absolute HTTP or HTTPS URL.
  JSON field 'target' (via --json)  string — Exact Browser target. Required when multiple pages are open, except list-tabs or commands selecting a tab.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs browser open-bookmark



```text
Usage: bangs browser open-bookmark [--target TARGET] --bookmark <value>
Access: [write]
Open a bookmark by its 1-based index, exact title, URL, or ref returned by listBookmarks.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --bookmark  string; required — Bookmark 1-based index, exact title, URL, or listBookmarks ref.
  JSON field 'target' (via --json)  string — Exact Browser target. Required when multiple pages are open, except list-tabs or commands selecting a tab.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs browser open-bookmark 'BOOKMARK'
```



## bangs browser reload



```text
Usage: bangs browser reload [--target TARGET]
Access: [write]
Reload the current tab.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  JSON field 'target' (via --json)  string — Exact Browser target. Required when multiple pages are open, except list-tabs or commands selecting a tab.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs browser remove-bookmark



```text
Usage: bangs browser remove-bookmark [--target TARGET] [--url <value>]
Access: [write]
Remove the current page's bookmark by default, or a bookmark by URL.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --url  string — Optional absolute HTTP or HTTPS bookmark URL.
  JSON field 'target' (via --json)  string — Exact Browser target. Required when multiple pages are open, except list-tabs or commands selecting a tab.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs browser search



```text
Usage: bangs browser search [--target TARGET] --query <value> [--site <value>]
Access: [write]
Search the web or YouTube. Use site 'youtube' for a YouTube search; omit it for a web search.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --query  string; required — Search text.
  --site  string; one of: "web", "google", "youtube"; default: "web" — Optional search site: web, google, or youtube.
  JSON field 'target' (via --json)  string — Exact Browser target. Required when multiple pages are open, except list-tabs or commands selecting a tab.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs browser search 'QUERY'
```
