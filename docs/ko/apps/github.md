# GitHub

GitHub에 연결한 뒤 계정과 저장소를 확인하세요. 이슈·파일·풀 리퀘스트를 살펴보고 공개 전에는 변경 내용과 대상 브랜치를 확인하세요.

> 선택한 저장소의 열린 이슈를 라벨별로 정리해 줘.

## 앱 찾기

외부 서비스 · `github` · `1.1.3`

설치된 앱과 현재 지원하는 명령을 확인하세요.

```bash
bangs github --help
```

자료를 읽기 전에 로그인 계정과 접근 범위를 확인하세요. 연결을 마치고 사용 가능한 명령을 다시 확인하세요.



## 관련 공통 명령

[`bangs mcp`](../shell/mcp.md)

## 명령어 상세 · 42



### github add


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`github add comment to pending review`](../../../reference/github.md#bangs-github-add-comment-to-pending-review) | 중요 변경 | Add review comment to the requester's latest pending pull request review. A pending review needs to already exist to call this… |
| [`github add issue comment`](../../../reference/github.md#bangs-github-add-issue-comment) | 중요 변경 | Add a comment and/or reaction to a specific issue or issue comment in a GitHub repository. Use this tool with pull requests as… |
| [`github add reply to pull request comment`](../../../reference/github.md#bangs-github-add-reply-to-pull-request-comment) | 중요 변경 | Add a reply and/or reaction to an existing pull request comment. This can create a new comment linked as a reply to the… |



### github create


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`github create branch`](../../../reference/github.md#bangs-github-create-branch) | 중요 변경 | Create a new branch in a GitHub repository |
| [`github create or update file`](../../../reference/github.md#bangs-github-create-or-update-file) | 중요 변경 | Create or update a single file in a GitHub repository.  |
| [`github create pull request`](../../../reference/github.md#bangs-github-create-pull-request) | 중요 변경 | Create a new pull request in a GitHub repository. |
| [`github create repository`](../../../reference/github.md#bangs-github-create-repository) | 중요 변경 | Create a new GitHub repository in your account or specified organization |



### github delete


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`github delete file`](../../../reference/github.md#bangs-github-delete-file) | 중요 변경 | Delete a file from a GitHub repository |



### github fork


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`github fork repository`](../../../reference/github.md#bangs-github-fork-repository) | 중요 변경 | Fork a GitHub repository to your account or specified organization |



### github get


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`github get commit`](../../../reference/github.md#bangs-github-get-commit) | 읽기 | Get details for a commit from a GitHub repository |
| [`github get file contents`](../../../reference/github.md#bangs-github-get-file-contents) | 읽기 | Get the contents of a file or directory from a GitHub repository |
| [`github get label`](../../../reference/github.md#bangs-github-get-label) | 읽기 | Get a specific label from a repository. |
| [`github get latest release`](../../../reference/github.md#bangs-github-get-latest-release) | 읽기 | Get the latest release in a GitHub repository |
| [`github get me`](../../../reference/github.md#bangs-github-get-me) | 읽기 | Get details of the authenticated GitHub user. Use this when a request is about the user's own profile for GitHub. Or when… |
| [`github get release by tag`](../../../reference/github.md#bangs-github-get-release-by-tag) | 읽기 | Get a specific release by its tag name in a GitHub repository |
| [`github get tag`](../../../reference/github.md#bangs-github-get-tag) | 읽기 | Get details about a specific git tag in a GitHub repository |
| [`github get team members`](../../../reference/github.md#bangs-github-get-team-members) | 읽기 | Get member usernames of a specific team in an organization. Limited to organizations accessible with current credentials |
| [`github get teams`](../../../reference/github.md#bangs-github-get-teams) | 읽기 | Get details of the teams the user is a member of. Limited to organizations accessible with current credentials |



### github issue


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`github issue read`](../../../reference/github.md#bangs-github-issue-read) | 읽기 | Get information about a specific issue in a GitHub repository. |
| [`github issue write`](../../../reference/github.md#bangs-github-issue-write) | 중요 변경 | Create a new or update an existing issue in a GitHub repository. |



### github list


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`github list branches`](../../../reference/github.md#bangs-github-list-branches) | 읽기 | List branches in a GitHub repository |
| [`github list commits`](../../../reference/github.md#bangs-github-list-commits) | 읽기 | Get list of commits of a branch in a GitHub repository. Returns at least 30 results per page by default, but can return more if… |
| [`github list issue fields`](../../../reference/github.md#bangs-github-list-issue-fields) | 읽기 | List issue fields for a repository or organization. Returns field definitions including name, type (text, number, date,… |
| [`github list issue types`](../../../reference/github.md#bangs-github-list-issue-types) | 읽기 | List supported issue types for a repository or its owner organization. When repo is omitted, returns org-level issue types… |
| [`github list issues`](../../../reference/github.md#bangs-github-list-issues) | 읽기 | List issues in a GitHub repository. For pagination, use the 'endCursor' from the previous response's 'pageInfo' in the 'after'… |
| [`github list pull requests`](../../../reference/github.md#bangs-github-list-pull-requests) | 읽기 | List pull requests in a GitHub repository. If the user specifies an author, then DO NOT use this tool and use the… |
| [`github list releases`](../../../reference/github.md#bangs-github-list-releases) | 읽기 | List releases in a GitHub repository |
| [`github list repository collaborators`](../../../reference/github.md#bangs-github-list-repository-collaborators) | 읽기 | List collaborators of a GitHub repository. Results are paginated; the response includes 'nextPage', 'prevPage', 'firstPage', and… |
| [`github list tags`](../../../reference/github.md#bangs-github-list-tags) | 읽기 | List git tags in a GitHub repository |



### github merge


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`github merge pull request`](../../../reference/github.md#bangs-github-merge-pull-request) | 중요 변경 | Merge a pull request in a GitHub repository. |



### github pull


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`github pull request read`](../../../reference/github.md#bangs-github-pull-request-read) | 읽기 | Get information on a specific pull request in GitHub repository. |
| [`github pull request review write`](../../../reference/github.md#bangs-github-pull-request-review-write) | 중요 변경 | Create and/or submit, delete review of a pull request. |



### github push


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`github push files`](../../../reference/github.md#bangs-github-push-files) | 중요 변경 | Push multiple files to a GitHub repository in a single commit |



### github request


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`github request copilot review`](../../../reference/github.md#bangs-github-request-copilot-review) | 중요 변경 | Request a GitHub Copilot code review for a pull request. Use this for automated feedback on pull requests, usually before… |



### github search


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`github search code`](../../../reference/github.md#bangs-github-search-code) | 읽기 | Fast and precise code search across ALL GitHub repositories using GitHub's native search engine. Best for finding exact symbols,… |
| [`github search commits`](../../../reference/github.md#bangs-github-search-commits) | 읽기 | Search for commits across GitHub repositories using GitHub's commit search syntax. Useful for finding specific changes, authors,… |
| [`github search issues`](../../../reference/github.md#bangs-github-search-issues) | 읽기 | Search issues using natural-language semantic matching. Best for conceptual or paraphrased queries (e.g. "login fails after… |
| [`github search pull requests`](../../../reference/github.md#bangs-github-search-pull-requests) | 읽기 | Search for pull requests in GitHub repositories using issues search syntax already scoped to is:pr |
| [`github search repositories`](../../../reference/github.md#bangs-github-search-repositories) | 읽기 | Find GitHub repositories by name, description, readme, topics, or other metadata. Perfect for discovering projects, finding… |
| [`github search users`](../../../reference/github.md#bangs-github-search-users) | 읽기 | Find GitHub users by username, real name, or other profile information. Useful for locating developers, contributors, or team… |



### github sub


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`github sub issue write`](../../../reference/github.md#bangs-github-sub-issue-write) | 중요 변경 | Add a sub-issue to a parent issue in a GitHub repository. |



### github ui


| 명령 | 권한 | 기능 원문 |
| --- | --- | --- |
| [`github ui get`](../../../reference/github.md#bangs-github-ui-get) | 읽기 | Fetch UI data for MCP Apps (labels, assignees, milestones, issue types, branches, issue fields, reviewers). |
