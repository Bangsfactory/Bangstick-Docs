# Browser

사이트를 열고 탭 목록에서 대상을 찾으세요. 이동 뒤에는 제목과 주소를 다시 확인하세요. 북마크는 세션이 끝나도 남습니다.

> 열린 탭에서 공식 사이트를 찾아 페이지 제목을 알려 줘.

## 앱 찾기

작업 공간 · `browser` · `1.0.0`

설치된 앱과 현재 지원하는 명령을 확인하세요.

```bash
bangs browser --help
bangs open 'Browser'
```



## 작업 따라 하기

[브라우저에서 작업할 탭 확인하기](../guides/browser.md)

## 관련 공통 명령

[`bangs open`](../shell/open.md) · [`bangs inspect`](../shell/inspect.md) · [`bangs act`](../shell/act.md)

## 명령어 상세 · 15



| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`browser activate-tab`](../../../reference/browser.md#bangs-browser-activate-tab) | 변경 | Activate the exact target returned by list-tabs, regardless of its window. |
| [`browser add-bookmark`](../../../reference/browser.md#bangs-browser-add-bookmark) | 변경 | Bookmark the current page by default, or an optional absolute HTTP or HTTPS URL and title. |
| [`browser back`](../../../reference/browser.md#bangs-browser-back) | 변경 | Go back in the current tab's history. |
| [`browser close-tab`](../../../reference/browser.md#bangs-browser-close-tab) | 변경 | Close an exact Browser target. Closing the last page also closes its empty window. |
| [`browser forward`](../../../reference/browser.md#bangs-browser-forward) | 변경 | Go forward in the current tab's history. |
| [`browser get-page-info`](../../../reference/browser.md#bangs-browser-get-page-info) | 읽기 | Return the Browser's current URL and page title. |
| [`browser list-bookmarks`](../../../reference/browser.md#bangs-browser-list-bookmarks) | 읽기 | Return bookmarks with a 1-based index, title, URL, and stable bookmark reference. |
| [`browser list-tabs`](../../../reference/browser.md#bangs-browser-list-tabs) | 읽기 | List Browser pages with their fixed target, window, title, URL and active state. Use the same target for inspect, capture, input… |
| [`browser move-tab`](../../../reference/browser.md#bangs-browser-move-tab) | 변경 | Move a Browser target into another target's window; omit destination to detach into a new window. The page and target are… |
| [`browser navigate`](../../../reference/browser.md#bangs-browser-navigate) | 변경 | Navigate the Browser to an absolute HTTP or HTTPS URL. |
| [`browser new-tab`](../../../reference/browser.md#bangs-browser-new-tab) | 변경 | Open a new Browser tab. Optionally supply an absolute HTTP or HTTPS URL. |
| [`browser open-bookmark`](../../../reference/browser.md#bangs-browser-open-bookmark) | 변경 | Open a bookmark by its 1-based index, exact title, URL, or ref returned by listBookmarks. |
| [`browser reload`](../../../reference/browser.md#bangs-browser-reload) | 변경 | Reload the current tab. |
| [`browser remove-bookmark`](../../../reference/browser.md#bangs-browser-remove-bookmark) | 변경 | Remove the current page's bookmark by default, or a bookmark by URL. |
| [`browser search`](../../../reference/browser.md#bangs-browser-search) | 변경 | Search the web or YouTube. Use site 'youtube' for a YouTube search; omit it for a web search. |
