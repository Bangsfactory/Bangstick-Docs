# Find a clause and cite its PDF page

Locate a phrase and confirm it in context before quoting a page.

> Show the warranty clause, including exceptions, and the page where each appears.

Open the file with Studio. Select the intended tab and use the exact target from `bangs ps`. Search for a short literal phrase.

```bash
bangs studio pdf info --target TARGET
bangs studio pdf search --target TARGET --query 'warranty' --limit 5
```

Use the viewer page number from the result in place of PAGE, counting from 1.

```bash
bangs studio pdf page text --target TARGET --page PAGE
```

Read the surrounding paragraph and the next page if the sentence continues. Keep printed and viewer page numbers distinct. When a scan yields no searchable text, inspect the visible page. An empty search alone does not establish that the clause is absent.
