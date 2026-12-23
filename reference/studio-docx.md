# studio-docx · Bangstick CLI

[All commands](../docs/en/commands.md) · [한국어](../docs/ko/commands.md)

The blocks below describe syntax. Replace placeholders and check the installed help before running a command.


## bangs studio docx info



```text
Usage: bangs studio docx info [--target TARGET]
Access: [read]
Read active DOCX name, dirty state, character count and a short text preview.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio docx replace text



```text
Usage: bangs studio docx replace text [--target TARGET] --text <value>
Access: [write]
Replace the active DOCX body with plain-text paragraphs while keeping the DOCX editor active.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --text  string; required — Complete replacement body text; newlines create paragraphs.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio docx replace text 'TEXT'
```



## bangs studio docx text



```text
Usage: bangs studio docx text [--target TARGET]
Access: [read]
Read the active DOCX document as normalized plain text for inspection and reasoning.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```
