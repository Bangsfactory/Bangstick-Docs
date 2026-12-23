# Read a DOCX without losing formatting

Read a Word document in Studio and keep its formatting intact.

> Extract the deadlines as a short checklist. Keep the document unchanged.

Open the .docx file in Studio. Confirm the active document and unsaved state before reading its normalized plain text.

```bash
bangs studio docx info --target TARGET
bangs studio docx text --target TARGET
```

Compare the extracted dates with the rendered document, especially tables and footnotes. If the text is incomplete, report what could be verified. Replacing the entire body with plain text can discard structure. Use the editor to make a limited revision in a copy.
