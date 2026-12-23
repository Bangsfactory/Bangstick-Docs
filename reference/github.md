# github · Bangstick CLI

[All commands](../docs/en/commands.md) · [한국어](../docs/ko/commands.md)

The blocks below describe syntax. Replace placeholders and check the installed help before running a command.


## bangs github add comment to pending review



```text
Usage: bangs github add comment to pending review --body <value> [--line <number>] --owner <value> --path <value> --pull-number <number> --repo <value> [--side <value>] [--start-line <number>] [--start-side <value>] --subject-type <value>
Access: [destructive]
Add review comment to the requester's latest pending pull request review. A pending review needs to already exist to call this (check with the user if not sure).
Options:
  --body  string; required — The text of the review comment
  --line  number — The line of the blob in the pull request diff that the comment applies to. For multi-line comments, the last line of the range
  --owner  string; required — Repository owner
  --path  string; required — The relative path to the file that necessitates a comment
  --pull-number  number; required — Pull request number
  --repo  string; required — Repository name
  --side  string; one of: "LEFT", "RIGHT" — The side of the diff to comment on. LEFT indicates the previous state, RIGHT indicates the new state
  --start-line  number — For multi-line comments, the first line of the range that the comment applies to
  --start-side  string; one of: "LEFT", "RIGHT" — For multi-line comments, the starting side of the diff that the comment applies to. LEFT indicates the previous state, RIGHT indicates the new state
  --subject-type  string; required; one of: "FILE", "LINE" — The level at which the comment is targeted
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs github add issue comment



```text
Usage: bangs github add issue comment [--body <value>] [--comment-id <integer>] --issue-number <number> --owner <value> [--reaction <value>] --repo <value>
Access: [destructive]
Add a comment and/or reaction to a specific issue or issue comment in a GitHub repository. Use this tool with pull requests as well (in this case pass pull request number as issue_number), but only if user is not asking specifically to add or react to review comments. At least one of body or reaction is required.
Options:
  --body  string — Comment content. Required unless reaction is provided.
  --comment-id  integer — The numeric ID of the issue or pull request comment to react to. Use this for reactions to comments; omit it to react to the issue or pull request itself. Cannot be combined with body.
  --issue-number  number; required — Issue or pull request number to comment on or react to.
  --owner  string; required — Repository owner
  --reaction  string; one of: "\u002B1", "-1", "laugh", "confused", "heart", "hooray", "rocket", "eyes" — Emoji reaction to add. Required unless body is provided.
  --repo  string; required — Repository name
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs github add reply to pull request comment



```text
Usage: bangs github add reply to pull request comment [--body <value>] --comment-id <number> --owner <value> [--pull-number <number>] [--reaction <value>] --repo <value>
Access: [destructive]
Add a reply and/or reaction to an existing pull request comment. This can create a new comment linked as a reply to the specified comment, add an emoji reaction to the specified comment, or do both. At least one of body or reaction is required.
Options:
  --body  string — The text of the reply. Required unless reaction is provided.
  --comment-id  number; required — The numeric ID of the pull request review comment to reply or react to. Use the number from a #discussion_r... anchor, not the GraphQL thread node ID (PRRT_...).
  --owner  string; required — Repository owner
  --pull-number  number — Pull request number. Required when body is provided.
  --reaction  string; one of: "\u002B1", "-1", "laugh", "confused", "heart", "hooray", "rocket", "eyes" — Emoji reaction to add. Required unless body is provided.
  --repo  string; required — Repository name
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs github create branch



```text
Usage: bangs github create branch --branch <value> [--from-branch <value>] --owner <value> --repo <value>
Access: [destructive]
Create a new branch in a GitHub repository
Options:
  --branch  string; required — Name for new branch
  --from-branch  string — Source branch (defaults to repo default)
  --owner  string; required — Repository owner
  --repo  string; required — Repository name
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs github create or update file



```text
Usage: bangs github create or update file [--allow-symlink-write] --branch <value> --content <value> --message <value> --owner <value> --path <value> --repo <value> [--sha <value>]
Access: [destructive]
Create or update a single file in a GitHub repository. 
If updating, you should provide the SHA of the file you want to update. Use this tool to create or update a file in a GitHub repository remotely; do not use it for local file operations.

To obtain the current blob SHA before updating, call the get_file_contents tool with the same owner, repo, and path, and set its ref parameter to this tool's branch value. The first text result reports the blob SHA for the requested path.

SHA MUST be provided for existing file updates.
Options:
  --allow-symlink-write  boolean; default: false  (--no-allow-symlink-write sets false) — Set true to update a symbolic link itself; content must be its new target path.
  --branch  string; required — Branch to create/update the file in
  --content  string; required — Content of the file, exactly as it should appear once written. Do not base64-encode it; this server does that before calling the REST API.
  --message  string; required — Commit message
  --owner  string; required — Repository owner (username or organization)
  --path  string; required — Path where to create/update the file
  --repo  string; required — Repository name
  --sha  string — The blob SHA of the file being replaced. Required if the file already exists. Retrieve it with get_file_contents using the same owner, repo, and path, with ref set to this tool's branch value.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs github create pull request



```text
Usage: bangs github create pull request --base <value> [--body <value>] [--draft] --head <value> [--maintainer-can-modify] --owner <value> --repo <value> [--reviewers <json>] --title <value>
Access: [destructive]
Create a new pull request in a GitHub repository.
Options:
  --base  string; required — Branch to merge into
  --body  string — PR description
  --draft  boolean  (--no-draft sets false) — Create as draft PR
  --head  string; required — Branch containing changes
  --maintainer-can-modify  boolean  (--no-maintainer-can-modify sets false) — Allow maintainer edits
  --owner  string; required — Repository owner
  --repo  string; required — Repository name
  --reviewers  array — GitHub usernames or ORG/team-slug team reviewers to request reviews from
  --title  string; required — PR title
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs github create repository



```text
Usage: bangs github create repository [--auto-init] [--description <value>] --name <value> [--organization <value>] [--private]
Access: [destructive]
Create a new GitHub repository in your account or specified organization
Options:
  --auto-init  boolean  (--no-auto-init sets false) — Initialize with README
  --description  string — Repository description
  --name  string; required — Repository name
  --organization  string — Organization to create the repository in (omit to create in your personal account)
  --private  boolean; default: true  (--no-private sets false) — Whether the repository should be private. Defaults to true (private) when omitted.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs github create repository 'NAME'
```



## bangs github delete file



```text
Usage: bangs github delete file --branch <value> --message <value> --owner <value> --path <value> --repo <value>
Access: [destructive]
Delete a file from a GitHub repository
Options:
  --branch  string; required — Branch to delete the file from
  --message  string; required — Commit message
  --owner  string; required — Repository owner (username or organization)
  --path  string; required — Path to the file to delete
  --repo  string; required — Repository name
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs github fork repository



```text
Usage: bangs github fork repository [--organization <value>] --owner <value> --repo <value>
Access: [destructive]
Fork a GitHub repository to your account or specified organization
Options:
  --organization  string — Organization to fork to
  --owner  string; required — Repository owner
  --repo  string; required — Repository name
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs github get commit



```text
Usage: bangs github get commit [--detail <value>] --owner <value> [--page <number>] [--per-page <number>] --repo <value> --sha <value>
Access: [read]
Get details for a commit from a GitHub repository
Options:
  --detail  string; one of: "none", "stats", "full_patch"; default: "stats" — Level of detail to include for changed files. "none" omits stats and files entirely. "stats" (default) includes per-file metadata: filename, status, and lines-of-code counts (additions, deletions, changes), with no patch content. "full_patch" additionally includes the unified diff content for each file and can be very large.
  --owner  string; required — Repository owner
  --page  number — Page number for pagination (min 1)
  --per-page  number — Results per page for pagination (min 1, max 100)
  --repo  string; required — Repository name
  --sha  string; required — Commit SHA, branch name, or tag name
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs github get file contents



```text
Usage: bangs github get file contents [--fields <json>] --owner <value> [--path <value>] [--ref <value>] --repo <value> [--sha <value>]
Access: [read]
Get the contents of a file or directory from a GitHub repository
Options:
  --fields  array — Subset of fields to return for each entry when the path is a directory. If omitted, all fields are returned. Ignored when the path is a single file. Use this to reduce response size when listing directories and you only need specific fields, e.g. just 'name' and 'type'.
  --owner  string; required — Repository owner (username or organization)
  --path  string; default: "/" — Path to file/directory
  --ref  string — Accepts optional git refs such as `refs/tags/{tag}`, `refs/heads/{branch}` or `refs/pull/{pr_number}/head`
  --repo  string; required — Repository name
  --sha  string — Accepts optional commit SHA. If specified, it will be used instead of ref
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs github get label



```text
Usage: bangs github get label --name <value> --owner <value> --repo <value>
Access: [read]
Get a specific label from a repository.
Options:
  --name  string; required — Label name.
  --owner  string; required — Repository owner (username or organization name)
  --repo  string; required — Repository name
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs github get latest release



```text
Usage: bangs github get latest release --owner <value> --repo <value>
Access: [read]
Get the latest release in a GitHub repository
Options:
  --owner  string; required — Repository owner
  --repo  string; required — Repository name
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs github get me



```text
Usage: bangs github get me
Access: [read]
Get details of the authenticated GitHub user. Use this when a request is about the user's own profile for GitHub. Or when information is missing to build other tool calls.
Options:
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs github get release by tag



```text
Usage: bangs github get release by tag --owner <value> --repo <value> --tag <value>
Access: [read]
Get a specific release by its tag name in a GitHub repository
Options:
  --owner  string; required — Repository owner
  --repo  string; required — Repository name
  --tag  string; required — Tag name (e.g., 'v1.0.0')
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs github get tag



```text
Usage: bangs github get tag --owner <value> --repo <value> --tag <value>
Access: [read]
Get details about a specific git tag in a GitHub repository
Options:
  --owner  string; required — Repository owner
  --repo  string; required — Repository name
  --tag  string; required — Tag name
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs github get team members



```text
Usage: bangs github get team members --org <value> --team-slug <value>
Access: [read]
Get member usernames of a specific team in an organization. Limited to organizations accessible with current credentials
Options:
  --org  string; required — Organization login (owner) that contains the team.
  --team-slug  string; required — Team slug
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs github get teams



```text
Usage: bangs github get teams [--user <value>]
Access: [read]
Get details of the teams the user is a member of. Limited to organizations accessible with current credentials
Options:
  --user  string — Username to get teams for. If not provided, uses the authenticated user.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs github issue read



```text
Usage: bangs github issue read --issue-number <number> --method <value> --owner <value> [--page <number>] [--per-page <number>] --repo <value>
Access: [read]
Get information about a specific issue in a GitHub repository.
Options:
  --issue-number  number; required — The number of the issue
  --method  string; required; one of: "get", "get_comments", "get_sub_issues", "get_parent", "get_labels" — The read operation to perform on a single issue.
Options are:
1. get - Get issue details. Also returns best-effort hierarchy flags (`has_parent`, `has_children`); `parent` and `sub_issues_summary` are optional relationship summaries, and `closed_by_pull_requests` summarizes the pull requests configured to close the issue as `total_count` plus up to 5 `references`.
2. get_comments - Get issue comments.
3. get_sub_issues - Get sub-issues (children) of the issue.
4. get_parent - Get the parent issue, if this issue is a sub-issue of another.
5. get_labels - Get labels assigned to the issue.
  --owner  string; required — The owner of the repository
  --page  number — Page number for pagination (min 1)
  --per-page  number — Results per page for pagination (min 1, max 100)
  --repo  string; required — The name of the repository
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs github issue write



```text
Usage: bangs github issue write [--assignees <json>] [--body <value>] [--duplicate-of <number>] [--issue-fields <json>] [--issue-number <number>] [--labels <json>] --method <value> [--milestone <number>] --owner <value> [--parent-issue-number <number>] [--parent-owner <value>] [--parent-repo <value>] --repo <value> [--state <value>] [--state-reason <value>] [--status <value>] [--title <value>] [--type <value>]
Access: [destructive]
Create a new or update an existing issue in a GitHub repository.
Options:
  --assignees  array — Usernames to assign to this issue
  --body  string — Issue body content
  --duplicate-of  number — Issue number that this issue is a duplicate of. Required when state_reason is 'duplicate'.
  --issue-fields  array — Issue field values to set or clear. Each item requires 'field_name' and exactly one of 'value', 'field_option_name', or 'delete: true'.
  --issue-number  number — Issue number to update
  --labels  array — Labels to apply to this issue
  --method  string; required; one of: "create", "update" — Write operation to perform on a single issue.
Options are:
- 'create' - creates a new issue.
- 'update' - updates an existing issue.
  --milestone  number — Milestone number
  --owner  string; required — Repository owner
  --parent-issue-number  number — Issue number of the parent issue. Only used when method is 'create' and cannot be combined with issue_fields. The new issue is created and attached to this parent in the same operation.
  --parent-owner  string — Repository owner of the parent issue. Must be provided with parent_repo. Omit both to use owner and repo. Only used when method is 'create' and parent_issue_number is provided.
  --parent-repo  string — Repository name of the parent issue. Must be provided with parent_owner. Omit both to use owner and repo. Only used when method is 'create' and parent_issue_number is provided.
  --repo  string; required — Repository name
  --state  string; one of: "open", "closed" — New state
  --state-reason  string; one of: "completed", "not_planned", "duplicate" — Reason for the state change. Ignored unless state is changed.
  --status  string; one of: "Draft", "Backlog", "Todo", "In progress", "In review" — Initial planning status (create only). Only open statuses are supported. Draft and Backlog are backlog; Todo is planned; In progress and In review are started. Omit to use the default status, Backlog.
  --title  string — Issue title
  --type  string — Type of this issue. For updates, pass null to remove the current type. Only use if issue types are enabled for this repository. Use list_issue_types to get valid type values for this repository or its owner organization. If the repository doesn't support issue types, omit this parameter.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs github list branches



```text
Usage: bangs github list branches --owner <value> [--page <number>] [--per-page <number>] --repo <value>
Access: [read]
List branches in a GitHub repository
Options:
  --owner  string; required — Repository owner
  --page  number — Page number for pagination (min 1)
  --per-page  number — Results per page for pagination (min 1, max 100)
  --repo  string; required — Repository name
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs github list commits



```text
Usage: bangs github list commits [--author <value>] [--fields <json>] --owner <value> [--page <number>] [--path <value>] [--per-page <number>] --repo <value> [--sha <value>] [--since <value>] [--until <value>]
Access: [read]
Get list of commits of a branch in a GitHub repository. Returns at least 30 results per page by default, but can return more if specified using the perPage parameter (up to 100).
Options:
  --author  string — Author username or email address to filter commits by
  --fields  array — Subset of fields to return for each commit. If omitted, all fields are returned. Use this to reduce response size when you only need specific fields, e.g. just 'sha' and 'html_url'.
  --owner  string; required — Repository owner
  --page  number — Page number for pagination (min 1)
  --path  string — Only commits containing this file path will be returned
  --per-page  number — Results per page for pagination (min 1, max 100)
  --repo  string; required — Repository name
  --sha  string — Commit SHA, branch or tag name to list commits of. If not provided, uses the default branch of the repository. If a commit SHA is provided, will list commits up to that SHA.
  --since  string — Only commits after this date will be returned (ISO 8601 format: YYYY-MM-DDTHH:MM:SSZ or YYYY-MM-DD)
  --until  string — Only commits before this date will be returned (ISO 8601 format: YYYY-MM-DDTHH:MM:SSZ or YYYY-MM-DD)
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs github list issue fields



```text
Usage: bangs github list issue fields --owner <value> [--repo <value>]
Access: [read]
List issue fields for a repository or organization. Returns field definitions including name, type (text, number, date, single_select), and for single_select fields the list of valid option names. When repo is omitted, returns org-level fields directly.
Options:
  --owner  string; required — The account owner of the repository or organization. The name is not case sensitive.
  --repo  string — The name of the repository. When provided, returns fields for this specific repository (inherited from its organization). When omitted, returns org-level fields directly.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs github list issue fields 'OWNER'
```



## bangs github list issue types



```text
Usage: bangs github list issue types --owner <value> [--repo <value>]
Access: [read]
List supported issue types for a repository or its owner organization. When repo is omitted, returns org-level issue types directly.
Options:
  --owner  string; required — The account owner of the repository or organization.
  --repo  string — The name of the repository. When provided, returns issue types for this specific repository. When omitted, returns org-level issue types directly.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs github list issue types 'OWNER'
```



## bangs github list issues



```text
Usage: bangs github list issues [--after <value>] [--direction <value>] [--field-filters <json>] [--fields <json>] [--labels <json>] [--order-by <value>] --owner <value> [--per-page <number>] --repo <value> [--since <value>] [--state <value>]
Access: [read]
List issues in a GitHub repository. For pagination, use the 'endCursor' from the previous response's 'pageInfo' in the 'after' parameter.
Options:
  --after  string — Cursor for pagination. Use the cursor from the previous response.
  --direction  string; one of: "ASC", "DESC" — Order direction. If provided, the 'orderBy' also needs to be provided.
  --field-filters  array — Filter by custom issue field values. Each entry takes a field_name and a value; the server looks up the field and coerces the value to its type (single-select option name, text, number, or YYYY-MM-DD date).
  --fields  array — Subset of fields to return for each issue. If omitted, all fields are returned. Use this to reduce response size when you only need specific fields; omitting 'body' and 'field_values' in particular drops the largest per-result data.
  --labels  array — Filter by labels
  --order-by  string; one of: "CREATED_AT", "UPDATED_AT", "COMMENTS" — Order issues by field. If provided, the 'direction' also needs to be provided.
  --owner  string; required — Repository owner
  --per-page  number — Results per page for pagination (min 1, max 100)
  --repo  string; required — Repository name
  --since  string — Filter by date (ISO 8601 timestamp)
  --state  string; one of: "OPEN", "CLOSED" — Filter by state, by default both open and closed issues are returned when not provided
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs github list pull requests



```text
Usage: bangs github list pull requests [--base <value>] [--direction <value>] [--fields <json>] [--head <value>] --owner <value> [--page <number>] [--per-page <number>] --repo <value> [--sort <value>] [--state <value>]
Access: [read]
List pull requests in a GitHub repository. If the user specifies an author, then DO NOT use this tool and use the search_pull_requests tool instead.
Options:
  --base  string — Filter by base branch
  --direction  string; one of: "asc", "desc" — Sort direction
  --fields  array — Subset of fields to return for each pull request. If omitted, all fields are returned. Use this to reduce response size when you only need specific fields; omitting 'body' in particular drops the largest per-result data.
  --head  string — Filter by head user/org and branch
  --owner  string; required — Repository owner
  --page  number — Page number for pagination (min 1)
  --per-page  number — Results per page for pagination (min 1, max 100)
  --repo  string; required — Repository name
  --sort  string; one of: "created", "updated", "popularity", "long-running" — Sort by
  --state  string; one of: "open", "closed", "all" — Filter by state
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs github list releases



```text
Usage: bangs github list releases [--fields <json>] --owner <value> [--page <number>] [--per-page <number>] --repo <value>
Access: [read]
List releases in a GitHub repository
Options:
  --fields  array — Subset of fields to return for each release. If omitted, all fields are returned. Use this to reduce response size when you only need specific fields; omitting 'body' in particular drops the largest per-release data.
  --owner  string; required — Repository owner
  --page  number — Page number for pagination (min 1)
  --per-page  number — Results per page for pagination (min 1, max 100)
  --repo  string; required — Repository name
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs github list repository collaborators



```text
Usage: bangs github list repository collaborators [--affiliation <value>] --owner <value> [--page <number>] [--per-page <number>] --repo <value>
Access: [read]
List collaborators of a GitHub repository. Results are paginated; the response includes `nextPage`, `prevPage`, `firstPage`, and `lastPage` fields. To get the next page, use the `nextPage` value as the `page` parameter.
Options:
  --affiliation  string; one of: "outside", "direct", "all" — Filter by affiliation. Can be one of: 'outside' (outside collaborators), 'direct' (all with permissions regardless of org membership), 'all' (all collaborators). Default: 'all'
  --owner  string; required — Repository owner
  --page  number — Page number for pagination (default 1, min 1)
  --per-page  number — Results per page for pagination (default 30, min 1, max 100)
  --repo  string; required — Repository name
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs github list tags



```text
Usage: bangs github list tags --owner <value> [--page <number>] [--per-page <number>] --repo <value>
Access: [read]
List git tags in a GitHub repository
Options:
  --owner  string; required — Repository owner
  --page  number — Page number for pagination (min 1)
  --per-page  number — Results per page for pagination (min 1, max 100)
  --repo  string; required — Repository name
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs github merge pull request



```text
Usage: bangs github merge pull request [--commit-message <value>] [--commit-title <value>] [--expected-head-sha <value>] [--merge-method <value>] --owner <value> --pull-number <number> --repo <value>
Access: [destructive]
Merge a pull request in a GitHub repository.
Options:
  --commit-message  string — Extra detail for merge commit
  --commit-title  string — Title for merge commit
  --expected-head-sha  string — The expected SHA of the pull request's HEAD ref
  --merge-method  string; one of: "merge", "squash", "rebase" — Merge method
  --owner  string; required — Repository owner
  --pull-number  number; required — Pull request number
  --repo  string; required — Repository name
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs github pull request read



```text
Usage: bangs github pull request read [--after <value>] --method <value> --owner <value> [--page <number>] [--per-page <number>] --pull-number <number> --repo <value>
Access: [read]
Get information on a specific pull request in GitHub repository.
Options:
  --after  string — Cursor for pagination, used only by the get_review_comments method. Pass the endCursor from the previous page's PageInfo to fetch the next page.
  --method  string; required; one of: "get", "get_diff", "get_status", "get_files", "get_commits", "get_review_comments", "get_reviews", "get_comments", "get_check_runs" — Action to specify what pull request data needs to be retrieved from GitHub. 
Possible options: 
 1. get - Get details of a specific pull request.
 2. get_diff - Get the diff of a pull request.
 3. get_status - Get combined commit status of a head commit in a pull request.
 4. get_files - Get the list of files changed in a pull request. Use with pagination parameters to control the number of results returned.
 5. get_commits - Get the list of commits on a pull request. Use with pagination parameters to control the number of results returned.
 6. get_review_comments - Get review threads on a pull request. Each thread contains logically grouped review comments made on the same code location during pull request reviews. Returns thread metadata and comments with nullable current and original line-range coordinates (line, start_line, original_line, original_start_line). Current coordinates are omitted when unavailable, such as for outdated comments. Use cursor-based pagination (perPage, after) to control results.
 7. get_reviews - Get the reviews on a pull request. When asked for review comments, use get_review_comments method. Use with pagination parameters to control the number of results returned.
 8. get_comments - Get comments on a pull request. Use this if user doesn't specifically want review comments. Use with pagination parameters to control the number of results returned.
 9. get_check_runs - Get check runs for the head commit of a pull request. Check runs are the individual CI/CD jobs and checks that run on the PR.
  --owner  string; required — Repository owner
  --page  number — Page number for pagination (min 1)
  --per-page  number — Results per page for pagination (min 1, max 100)
  --pull-number  number; required — Pull request number
  --repo  string; required — Repository name
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs github pull request review write



```text
Usage: bangs github pull request review write [--body <value>] [--commit-id <value>] [--event <value>] --method <value> --owner <value> --pull-number <number> --repo <value> [--resolution-reason <value>] [--thread-id <value>]
Access: [destructive]
Create and/or submit, delete review of a pull request.

Available methods:
- create: Create a new review of a pull request. If "event" parameter is provided, the review is submitted. If "event" is omitted, a pending review is created.
- submit_pending: Submit an existing pending review of a pull request. This requires that a pending review exists for the current user on the specified pull request. The "body" and "event" parameters are used when submitting the review.
- delete_pending: Delete an existing pending review of a pull request. This requires that a pending review exists for the current user on the specified pull request.
- resolve_thread: Resolve a review thread. Requires only "threadId" parameter with the thread's node ID (e.g., PRRT_kwDOxxx). The owner, repo, and pullNumber parameters are not used for this method. Resolving an already-resolved thread is a no-op.
- unresolve_thread: Unresolve a previously resolved review thread. Requires only "threadId" parameter. The owner, repo, and pullNumber parameters are not used for this method. Unresolving an already-unresolved thread is a no-op.
Options:
  --body  string — Review comment text
  --commit-id  string — SHA of commit to review
  --event  string; one of: "APPROVE", "REQUEST_CHANGES", "COMMENT" — Review action to perform.
  --method  string; required; one of: "create", "submit_pending", "delete_pending", "resolve_thread", "unresolve_thread" — The write operation to perform on pull request review.
  --owner  string; required — Repository owner
  --pull-number  number; required — Pull request number
  --repo  string; required — Repository name
  --resolution-reason  string; one of: "addressed", "wont-fix", "invalid" — Optional reason for resolving a Copilot code review thread: addressed, wont-fix, or invalid.
  --thread-id  string — The node ID of the review thread (e.g., PRRT_kwDOxxx). Required for resolve_thread and unresolve_thread methods. Get thread IDs from pull_request_read with method get_review_comments.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs github push files



```text
Usage: bangs github push files --branch <value> --files <json> --message <value> --owner <value> --repo <value>
Access: [destructive]
Push multiple files to a GitHub repository in a single commit
Options:
  --branch  string; required — Branch to push to
  --files  array; required — Array of file objects to push, each object with path (string) and content (string)
  --message  string; required — Commit message
  --owner  string; required — Repository owner
  --repo  string; required — Repository name
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs github request copilot review



```text
Usage: bangs github request copilot review --owner <value> --pull-number <number> --repo <value>
Access: [destructive]
Request a GitHub Copilot code review for a pull request. Use this for automated feedback on pull requests, usually before requesting a human reviewer.
Options:
  --owner  string; required — Repository owner
  --pull-number  number; required — Pull request number
  --repo  string; required — Repository name
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs github search code



```text
Usage: bangs github search code [--fields <json>] [--order <value>] [--page <number>] [--per-page <number>] --query <value> [--sort <value>]
Access: [read]
Fast and precise code search across ALL GitHub repositories using GitHub's native search engine. Best for finding exact symbols, functions, classes, or specific code patterns.
Options:
  --fields  array — Subset of fields to return for each code search result. If omitted, all fields are returned. Use this to reduce response size when you only need specific fields; omitting 'repository' and 'text_matches' in particular drops the largest per-result data.
  --order  string; one of: "asc", "desc" — Sort order for results
  --page  number — Page number for pagination (min 1)
  --per-page  number — Results per page for pagination (min 1, max 100)
  --query  string; required — Search query (GitHub code search REST). Implicit AND between terms; supports `OR`, `NOT`, and `"quoted phrase"` for exact match. Qualifiers: `repo:owner/repo`, `org:`, `user:`, `language:`, `path:dir` (prefix match), `filename:exact.ext`, `extension:`, `in:file`, `in:path`, `size:`, `is:archived`, `is:fork`. Max 256 chars. Examples: `WithContext language:go org:github`; `"package main" repo:o/r`; `func extension:go path:cmd repo:o/r`; `NOT TODO language:go repo:o/r`.
  --sort  string — Sort field ('indexed' only)
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs github search code 'QUERY'
```



## bangs github search commits



```text
Usage: bangs github search commits [--order <value>] [--page <number>] [--per-page <number>] --query <value> [--sort <value>]
Access: [read]
Search for commits across GitHub repositories using GitHub's commit search syntax. Useful for finding specific changes, authors, or messages across one or many repositories. Searches the default branch only.
Options:
  --order  string; one of: "asc", "desc" — Sort order
  --page  number — Page number for pagination (min 1)
  --per-page  number — Results per page for pagination (min 1, max 100)
  --query  string; required — Commit search query (GitHub commit search REST). Searches commit messages on the default branch only. Scope the search with `repo:owner/repo`, `org:`, or `user:` (queries without a scope qualifier match across all of GitHub and are usually not what you want). Other qualifiers: `author:`, `committer:`, `author-name:`, `committer-name:`, `author-email:`, `committer-email:`, `author-date:`, `committer-date:` (supports `>`, `<`, `>=`, `<=`, and `YYYY-MM-DD..YYYY-MM-DD` ranges), `merge:true|false`, `hash:`, `tree:`, `parent:`, `is:public`. Examples: `repo:owner/repo fix panic`; `org:github author:defunkt committer-date:>=2024-01-01`; `"refactor cache" repo:o/r`; `hash:abc1234 repo:o/r`.
  --sort  string; one of: "author-date", "committer-date" — Sort by author or committer date (defaults to best match)
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs github search commits 'QUERY'
```



## bangs github search issues



```text
Usage: bangs github search issues [--fields <json>] [--order <value>] [--owner <value>] [--page <number>] [--per-page <number>] --query <value> [--repo <value>] [--sort <value>]
Access: [read]
Search issues using natural-language semantic matching. Best for conceptual or paraphrased queries (e.g. "login fails after password reset"). Already scoped to is:issue. Filter by planning status with the status: qualifier, for example status:"In progress". Statuses: Draft, Backlog, Todo, In progress, In review, Done, Not planned, Duplicate.
Options:
  --fields  array — Subset of fields to return for each issue result. If omitted, all fields are returned. Use this to reduce response size when you only need specific fields; omitting 'body', 'reactions', and 'labels' in particular drops the largest per-result data.
  --order  string; one of: "asc", "desc" — Sort order
  --owner  string — Optional repository owner. If provided with repo, only issues for this repository are listed.
  --page  number — Page number for pagination (min 1)
  --per-page  number — Results per page for pagination (min 1, max 100)
  --query  string; required — The search query, as natural language. When the user gives alternative wordings, include them as plain words rather than joining them with OR.
  --repo  string — Optional repository name. If provided with owner, only issues for this repository are listed.
  --sort  string; one of: "comments", "reactions", "reactions-\u002B1", "reactions--1", "reactions-smile", "reactions-thinking_face", "reactions-heart", "reactions-tada", "interactions", "created", "updated" — Sort field by number of matches of categories, defaults to best match
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs github search issues 'QUERY'
```



## bangs github search pull requests



```text
Usage: bangs github search pull requests [--fields <json>] [--order <value>] [--owner <value>] [--page <number>] [--per-page <number>] --query <value> [--repo <value>] [--sort <value>]
Access: [read]
Search for pull requests in GitHub repositories using issues search syntax already scoped to is:pr
Options:
  --fields  array — Subset of fields to return for each pull request result. If omitted, all fields are returned. Use this to reduce response size when you only need specific fields; omitting 'body', 'reactions', and 'labels' in particular drops the largest per-result data.
  --order  string; one of: "asc", "desc" — Sort order
  --owner  string — Optional repository owner. If provided with repo, only pull requests for this repository are listed.
  --page  number — Page number for pagination (min 1)
  --per-page  number — Results per page for pagination (min 1, max 100)
  --query  string; required — Search query using GitHub pull request search syntax
  --repo  string — Optional repository name. If provided with owner, only pull requests for this repository are listed.
  --sort  string; one of: "comments", "reactions", "reactions-\u002B1", "reactions--1", "reactions-smile", "reactions-thinking_face", "reactions-heart", "reactions-tada", "interactions", "created", "updated" — Sort field by number of matches of categories, defaults to best match
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs github search pull requests 'QUERY'
```



## bangs github search repositories



```text
Usage: bangs github search repositories [--minimal-output] [--order <value>] [--page <number>] [--per-page <number>] --query <value> [--sort <value>]
Access: [read]
Find GitHub repositories by name, description, readme, topics, or other metadata. Perfect for discovering projects, finding examples, or locating specific repositories across GitHub.
Options:
  --minimal-output  boolean; default: true  (--no-minimal-output sets false) — Return minimal repository information (default: true). When false, modern clients receive additional curated repository details, not the complete GitHub API object. Legacy clients retain full GitHub API repository objects.
  --order  string; one of: "asc", "desc" — Sort order
  --page  number — Page number for pagination (min 1)
  --per-page  number — Results per page for pagination (min 1, max 100)
  --query  string; required — Repository search query. Examples: 'machine learning in:name stars:>1000 language:python', 'topic:react', 'user:facebook'. Supports advanced search syntax for precise filtering.
  --sort  string; one of: "stars", "forks", "help-wanted-issues", "updated" — Sort repositories by field, defaults to best match
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs github search repositories 'QUERY'
```



## bangs github search users



```text
Usage: bangs github search users [--order <value>] [--page <number>] [--per-page <number>] --query <value> [--sort <value>]
Access: [read]
Find GitHub users by username, real name, or other profile information. Useful for locating developers, contributors, or team members.
Options:
  --order  string; one of: "asc", "desc" — Sort order
  --page  number — Page number for pagination (min 1)
  --per-page  number — Results per page for pagination (min 1, max 100)
  --query  string; required — User search query. Examples: 'john smith', 'location:seattle', 'followers:>100'. Search is automatically scoped to type:user.
  --sort  string; one of: "followers", "repositories", "joined" — Sort users by number of followers or repositories, or when the person joined GitHub.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs github search users 'QUERY'
```



## bangs github sub issue write



```text
Usage: bangs github sub issue write [--after-id <number>] [--before-id <number>] --issue-number <number> --method <value> --owner <value> [--replace-parent] --repo <value> --sub-issue-id <number>
Access: [destructive]
Add a sub-issue to a parent issue in a GitHub repository.
Options:
  --after-id  number — The ID of the sub-issue to be prioritized after (either after_id OR before_id should be specified)
  --before-id  number — The ID of the sub-issue to be prioritized before (either after_id OR before_id should be specified)
  --issue-number  number; required — The number of the parent issue
  --method  string; required — The action to perform on a single sub-issue
Options are:
- 'add' - add a sub-issue to a parent issue in a GitHub repository.
- 'remove' - remove a sub-issue from a parent issue in a GitHub repository.
- 'reprioritize' - change the order of sub-issues within a parent issue in a GitHub repository. Use either 'after_id' or 'before_id' to specify the new position.
Writes issue hierarchy. To move a sub-issue to a new parent, use `add` with `replace_parent=true`; there is no writable parent field.
  --owner  string; required — Repository owner
  --replace-parent  boolean  (--no-replace-parent sets false) — When true, replaces the sub-issue's current parent issue. Use with 'add' method only.
  --repo  string; required — Repository name
  --sub-issue-id  number; required — The ID of the sub-issue to add. ID is not the same as issue number
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs github ui get



```text
Usage: bangs github ui get --method <value> --owner <value> [--repo <value>]
Access: [read]
Fetch UI data for MCP Apps (labels, assignees, milestones, issue types, branches, issue fields, reviewers).
Options:
  --method  string; required; one of: "labels", "assignees", "milestones", "issue_types", "branches", "issue_fields", "reviewers" — The type of data to fetch
  --owner  string; required — Repository owner (required for all methods)
  --repo  string — Repository name (required for labels, assignees, milestones, branches, issue fields, reviewers)
  --json <object>  Use one JSON object instead of individual function arguments.
```
