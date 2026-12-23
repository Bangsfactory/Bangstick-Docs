# GitHub

Connect GitHub and check the signed-in account and repository before reviewing issues, files or pull requests. Review changes and destination before publishing.

> List open issues in the chosen repository and group them by label.

## Find it

Connected services · `github` · `1.1.3`

Check the installed app and its available functions.

```bash
bangs github --help
```

Check the signed-in account and permitted scope before accessing data. Discover commands again after connecting.



## Related shell tools

[`bangs mcp`](../shell/mcp.md)

## Command reference · 42



### github add


| Command | Access | Purpose |
| --- | --- | --- |
| [`github add comment to pending review`](../../../reference/github.md#bangs-github-add-comment-to-pending-review) | destructive | Add review comment to the requester's latest pending pull request review. A pending review needs to already exist to call this… |
| [`github add issue comment`](../../../reference/github.md#bangs-github-add-issue-comment) | destructive | Add a comment and/or reaction to a specific issue or issue comment in a GitHub repository. Use this tool with pull requests as… |
| [`github add reply to pull request comment`](../../../reference/github.md#bangs-github-add-reply-to-pull-request-comment) | destructive | Add a reply and/or reaction to an existing pull request comment. This can create a new comment linked as a reply to the… |



### github create


| Command | Access | Purpose |
| --- | --- | --- |
| [`github create branch`](../../../reference/github.md#bangs-github-create-branch) | destructive | Create a new branch in a GitHub repository |
| [`github create or update file`](../../../reference/github.md#bangs-github-create-or-update-file) | destructive | Create or update a single file in a GitHub repository.  |
| [`github create pull request`](../../../reference/github.md#bangs-github-create-pull-request) | destructive | Create a new pull request in a GitHub repository. |
| [`github create repository`](../../../reference/github.md#bangs-github-create-repository) | destructive | Create a new GitHub repository in your account or specified organization |



### github delete


| Command | Access | Purpose |
| --- | --- | --- |
| [`github delete file`](../../../reference/github.md#bangs-github-delete-file) | destructive | Delete a file from a GitHub repository |



### github fork


| Command | Access | Purpose |
| --- | --- | --- |
| [`github fork repository`](../../../reference/github.md#bangs-github-fork-repository) | destructive | Fork a GitHub repository to your account or specified organization |



### github get


| Command | Access | Purpose |
| --- | --- | --- |
| [`github get commit`](../../../reference/github.md#bangs-github-get-commit) | read | Get details for a commit from a GitHub repository |
| [`github get file contents`](../../../reference/github.md#bangs-github-get-file-contents) | read | Get the contents of a file or directory from a GitHub repository |
| [`github get label`](../../../reference/github.md#bangs-github-get-label) | read | Get a specific label from a repository. |
| [`github get latest release`](../../../reference/github.md#bangs-github-get-latest-release) | read | Get the latest release in a GitHub repository |
| [`github get me`](../../../reference/github.md#bangs-github-get-me) | read | Get details of the authenticated GitHub user. Use this when a request is about the user's own profile for GitHub. Or when… |
| [`github get release by tag`](../../../reference/github.md#bangs-github-get-release-by-tag) | read | Get a specific release by its tag name in a GitHub repository |
| [`github get tag`](../../../reference/github.md#bangs-github-get-tag) | read | Get details about a specific git tag in a GitHub repository |
| [`github get team members`](../../../reference/github.md#bangs-github-get-team-members) | read | Get member usernames of a specific team in an organization. Limited to organizations accessible with current credentials |
| [`github get teams`](../../../reference/github.md#bangs-github-get-teams) | read | Get details of the teams the user is a member of. Limited to organizations accessible with current credentials |



### github issue


| Command | Access | Purpose |
| --- | --- | --- |
| [`github issue read`](../../../reference/github.md#bangs-github-issue-read) | read | Get information about a specific issue in a GitHub repository. |
| [`github issue write`](../../../reference/github.md#bangs-github-issue-write) | destructive | Create a new or update an existing issue in a GitHub repository. |



### github list


| Command | Access | Purpose |
| --- | --- | --- |
| [`github list branches`](../../../reference/github.md#bangs-github-list-branches) | read | List branches in a GitHub repository |
| [`github list commits`](../../../reference/github.md#bangs-github-list-commits) | read | Get list of commits of a branch in a GitHub repository. Returns at least 30 results per page by default, but can return more if… |
| [`github list issue fields`](../../../reference/github.md#bangs-github-list-issue-fields) | read | List issue fields for a repository or organization. Returns field definitions including name, type (text, number, date,… |
| [`github list issue types`](../../../reference/github.md#bangs-github-list-issue-types) | read | List supported issue types for a repository or its owner organization. When repo is omitted, returns org-level issue types… |
| [`github list issues`](../../../reference/github.md#bangs-github-list-issues) | read | List issues in a GitHub repository. For pagination, use the 'endCursor' from the previous response's 'pageInfo' in the 'after'… |
| [`github list pull requests`](../../../reference/github.md#bangs-github-list-pull-requests) | read | List pull requests in a GitHub repository. If the user specifies an author, then DO NOT use this tool and use the… |
| [`github list releases`](../../../reference/github.md#bangs-github-list-releases) | read | List releases in a GitHub repository |
| [`github list repository collaborators`](../../../reference/github.md#bangs-github-list-repository-collaborators) | read | List collaborators of a GitHub repository. Results are paginated; the response includes 'nextPage', 'prevPage', 'firstPage', and… |
| [`github list tags`](../../../reference/github.md#bangs-github-list-tags) | read | List git tags in a GitHub repository |



### github merge


| Command | Access | Purpose |
| --- | --- | --- |
| [`github merge pull request`](../../../reference/github.md#bangs-github-merge-pull-request) | destructive | Merge a pull request in a GitHub repository. |



### github pull


| Command | Access | Purpose |
| --- | --- | --- |
| [`github pull request read`](../../../reference/github.md#bangs-github-pull-request-read) | read | Get information on a specific pull request in GitHub repository. |
| [`github pull request review write`](../../../reference/github.md#bangs-github-pull-request-review-write) | destructive | Create and/or submit, delete review of a pull request. |



### github push


| Command | Access | Purpose |
| --- | --- | --- |
| [`github push files`](../../../reference/github.md#bangs-github-push-files) | destructive | Push multiple files to a GitHub repository in a single commit |



### github request


| Command | Access | Purpose |
| --- | --- | --- |
| [`github request copilot review`](../../../reference/github.md#bangs-github-request-copilot-review) | destructive | Request a GitHub Copilot code review for a pull request. Use this for automated feedback on pull requests, usually before… |



### github search


| Command | Access | Purpose |
| --- | --- | --- |
| [`github search code`](../../../reference/github.md#bangs-github-search-code) | read | Fast and precise code search across ALL GitHub repositories using GitHub's native search engine. Best for finding exact symbols,… |
| [`github search commits`](../../../reference/github.md#bangs-github-search-commits) | read | Search for commits across GitHub repositories using GitHub's commit search syntax. Useful for finding specific changes, authors,… |
| [`github search issues`](../../../reference/github.md#bangs-github-search-issues) | read | Search issues using natural-language semantic matching. Best for conceptual or paraphrased queries (e.g. "login fails after… |
| [`github search pull requests`](../../../reference/github.md#bangs-github-search-pull-requests) | read | Search for pull requests in GitHub repositories using issues search syntax already scoped to is:pr |
| [`github search repositories`](../../../reference/github.md#bangs-github-search-repositories) | read | Find GitHub repositories by name, description, readme, topics, or other metadata. Perfect for discovering projects, finding… |
| [`github search users`](../../../reference/github.md#bangs-github-search-users) | read | Find GitHub users by username, real name, or other profile information. Useful for locating developers, contributors, or team… |



### github sub


| Command | Access | Purpose |
| --- | --- | --- |
| [`github sub issue write`](../../../reference/github.md#bangs-github-sub-issue-write) | destructive | Add a sub-issue to a parent issue in a GitHub repository. |



### github ui


| Command | Access | Purpose |
| --- | --- | --- |
| [`github ui get`](../../../reference/github.md#bangs-github-ui-get) | read | Fetch UI data for MCP Apps (labels, assignees, milestones, issue types, branches, issue fields, reviewers). |
