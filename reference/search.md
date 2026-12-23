# search · Bangstick CLI

[All commands](../docs/en/commands.md) · [한국어](../docs/ko/commands.md)

The blocks below describe syntax. Replace placeholders and check the installed help before running a command.


## bangs search



```text
Usage: bangs search <command>
Search indexed files, conversation and tool history, or the live internet through explicit file, history, and web commands.
Commands:
- `bangs search file "QUERY"` — Search indexed files, code, directories, and saved web evidence.
- `bangs search history [QUERY]` — Search prior conversation and tool history, or read the newest history without a query.
- `bangs search tool "QUESTION"` — Find app and tool commands for a task without executing them.
- `bangs search web "QUERY"` — Search the web for URLs, snippets and an optional AI summary; read source URLs to verify.
- `bangs search web "URL"` — Read a public URL over HTTP. Add --query "KEYWORDS" to follow related links; use inspect/act for interaction.
```



## bangs search file



```text
Usage: bangs search file QUERY [--match MATCH] [--path PATH] [--extensions JSON] [--types JSON] [--order ORDER] [--limit N] [--cursor CURSOR] [--json JSON]
Search indexed files, code, directories, and saved web evidence.
Arguments:
  QUERY  Search keywords. With web scope, a public HTTP/HTTPS URL crawls and extracts page evidence instead of searching engines.
Options:
  --match MATCH  auto|literal|related  Auto returns exact and related matches; use literal or related to restrict results.
  --path PATH  Optional exact file, directory, artifact://, or research:// scope. Preserve supplied path segments exactly.
  --extensions JSON  Optional suffixes such as .cs.
  --types JSON  Optional result kinds.
  --order ORDER  relevance|newest|oldest  Sort order.
  -n, --limit N  1..50  Web search returns 1 to 10 results. Local search accepts 1 to 50. For more file results, continue with nextCursor.
  --cursor CURSOR  Files: nextCursor; keep query, filters, order and limit.
  --query QUERY  Search keywords. With web scope, a public HTTP/HTTPS URL crawls and extracts page evidence instead of searching engines.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs search history



```text
Usage: bangs search history [QUERY] [--match MATCH] [--path PATH] [--extensions JSON] [--types JSON] [--order ORDER] [--limit N] [--json JSON]
Search prior conversation and tool history, or read the newest history without a query.
Arguments:
  QUERY  Search keywords. With web scope, a public HTTP/HTTPS URL crawls and extracts page evidence instead of searching engines.
Options:
  --match MATCH  auto|literal|related  Auto returns exact and related matches; use literal or related to restrict results.
  --path PATH  Optional exact file, directory, artifact://, or research:// scope. Preserve supplied path segments exactly.
  --extensions JSON  Optional suffixes such as .cs.
  --types JSON  Optional result kinds.
  --order ORDER  relevance|newest|oldest  Sort order.
  -n, --limit N  1..50  Web search returns 1 to 10 results. Local search accepts 1 to 50. For more file results, continue with nextCursor.
  --query QUERY  Search keywords. With web scope, a public HTTP/HTTPS URL crawls and extracts page evidence instead of searching engines.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs search tool



```text
Usage: bangs search tool QUESTION [--state STATE] [--parent PARENT] [--limit N] [--json JSON]
Find a command without executing it. An exact canonical command path (e.g. 'bangs desktop get', without arguments/options) is looked up without the Decision model and returns one result; an exact group returns its --help. Natural-language questions use the selected Decision model: follow only the highest-ranked group at each level, then return up to three commands from that group, not global top matches. Search scope: decision, model, generate, memory, script, cp, theme, desktop, observe, hub, app, mcp and registered applications. Already exposed basic, goal, schedule and batch commands are excluded; use bangs --help for those. Apps with no callable functions return an availability explanation and app help only. Returns COMMAND ARGUMENTS -- DESCRIPTION; argument values are placeholders from help, not inferred values. Use COMMAND --help for details.
Arguments:
  QUESTION  What you want to do next. Quote the question as one Bash argument.
Options:
  --question QUESTION  What you want to do next. Quote the question as one Bash argument.
  --state STATE  Optional current task state or a short previous result. Do not include secrets.
  --parent PARENT  Optional exact command path to search below, e.g. bangs bangsfactory-notion. Default: bangs.
  --limit N  1..3  Maximum commands from the final selected group; 1-3, default 3.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```



## bangs search web



```text
Usage: bangs search web QUERY [--search-queries JSON] [--crawl-query CRAWL-QUERY] [--depth N] [--required-domains JSON] [--preferred-domains JSON] [--excluded-domains JSON] [--freshness-days N] [--limit N] [--json JSON]
Search the live web for titles, URLs, snippets and an optional AI summary (10-second discovery budget). For URL research: bangs search web URL --query "KEYWORDS" --depth 1. Depth 0 reads only the URL; default 1 follows up to 4 relevant links per page, maximum depth 2, total 20 pages, HTTP only. No keywords means URL-only reading.
Arguments:
  QUERY  Search keywords. With web scope, a public HTTP/HTTPS URL crawls and extracts page evidence instead of searching engines.
Options:
  --also, --search-queries JSON  Alternate queries searched together.
  --query, --crawl-query CRAWL-QUERY  Rank links/passages by keywords. Omit to read only supplied URLs.
  --depth N  0..2  0=start only; default 1. Up to 4 links/page, 20 pages, 4 concurrent.
  --require-domain, --required-domains JSON  Required domains, including subdomains.
  --prefer-domain, --preferred-domains JSON  Domains to rank first.
  --exclude-domain, --excluded-domains JSON  Excluded domains.
  --freshness, --freshness-days N  Max age in days for current/latest results.
  -n, --limit N  1..50  Web search returns 1 to 10 results. Local search accepts 1 to 50. For more file results, continue with nextCursor.
  --json JSON  Supply one argument object; explicit options override matching JSON properties.
```
