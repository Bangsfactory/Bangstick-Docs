# inspect · Bangstick CLI

[All commands](../docs/en/commands.md) · [한국어](../docs/ko/commands.md)

The blocks below describe syntax. Replace placeholders and check the installed help before running a command.


## bangs inspect



```text
Usage: bangs inspect [REFERENCE] [--desktop] [--app APP_ID] [--target TARGET] [--wait MODE] [--max-chars N] [--commands] [--decision] [--action-limit N] [--query-first] [--query-only] [--compact] [--action ACT_ID] [--cursor CURSOR] [--page next|prev|N] [--snapshot SNAPSHOT_ID] [--role ROLE] [--only KIND] [--operation OPERATION] [--query TEXT [TEXT ...]] [--detail]
Read concise UI text and labeled action IDs without opening anything. With an explicit --target, start at page 0 and browse saved output using the same --target and --page next, prev or a visited number. Page navigation does not scroll the website. Desktop retains its existing overview format.
Arguments:
  REFERENCE  Running application target or an already-open URL/path. Omit to inspect the active application.
Options:
  --desktop  Inspect the managed desktop overview.
  --app APP_ID  Select a running application by its registered ID.
  --instance, --target TARGET  Exact running target from bangs ps. Reuse this target when paging saved inspection output.
  --wait MODE  none|stable  Inspect immediately (none) or wait for the target's stable-state check first (stable).
  --max-chars N  256..100000  Maximum output characters. Ordinary application inspection defaults to 2400; specify a larger value when needed. Saved --page navigation preserves the starting budget.
  --commands  Show executable command templates for inspected actions.
  --decision  Return versioned decision JSON: page text, bounded actions (default 25; --action-limit up to 255) and a continuation cursor. Continue with --decision --cursor CURSOR. Does not execute actions. Cannot combine with --desktop, --compact, --detail, --commands or --action.
  --action-limit N  1..255  Maximum actions per --decision output page (default 25, maximum 255). Model callers must reserve capacity for completion/none controls; byte limits may return a continuation.
  --query-first  Compatibility flag for the default --query behavior: rank matches first and retain nonmatches afterward within the output budget. Cannot combine with --query-only.
  --query-only  With --query, return only matching items and their context. No matches returns an empty result. Omit to rank matches first and retain the rest. Cursors preserve this mode. Cannot combine with --query-first.
  --compact  Explicitly select the default concise application output. Cannot combine with --detail, --commands or --action. Desktop uses its existing overview instead.
  --action ACT_ID  Read one exact action's full description and argument schema from --snapshot. Does not execute it. Cannot combine with --cursor, --query, --role, --operation, --only, --compact or --commands.
  --cursor CURSOR  Continue an existing inspection from its returned cursor.
  --page next|prev|N  Browse this session's saved pages for an explicit --target. Numbers start at 0 and must already be visited; next collects only when necessary, prev replays saved output. Do not combine with cursor, snapshot, filters, output size, detail, commands or decision. A new inspect without --page starts over. No total-page scan or website scrolling.
  --snapshot SNAPSHOT_ID  Read a saved inspection without inspecting the live UI again. Cannot be combined with --cursor.
  --role ROLE  Return only this element role from the inspection summary, such as link, button or textbox. Use link to find navigation and search-result links.
  --only KIND  actions|text  Search and return only actions (including their descriptions, values and context) or only body text. Omit for both. The cursor preserves this choice. Text-only cannot combine with --role, --operation or --commands. Cannot combine with --action or --desktop.
  --operation OPERATION  Return only this action operation from the inspection summary, such as fill or activate.
  --query TEXT [TEXT ...]  Search all collectable DOM in the current loaded page, rank matching items and their context first, then retain nonmatches within the output budget. No matches preserves the ordinary inspection order. Use --query-only to exclude nonmatches. Match case-insensitive substrings in names, values, selected options, descriptions, roles and context (hin also finds Hindi). Exact names and whole-word matches rank above word prefixes, then interior matches within the same field; names and current values have more weight than descriptions or context. List terms or repeat --query (up to 16 terms, 128 characters each, case-insensitive); one matching term suffices and more matches improve rank. Mixed output preserves text/action ownership; --only actions or text narrows output. Collection finishes within this call; incomplete searches fail explicitly without a cursor. More only paginates completed results exceeding the output budget, without changing order. Does not scroll to load more content. Put REFERENCE before --query or use --target; --query=TEXT accepts a leading '-'. --snapshot reuses retained collection; --role and --operation remain strict filters.
  --detail  Show the existing detailed JSON output, within the page budget. Follow the returned continuation for more.
```
