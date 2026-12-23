# studio-spreadsheet · Bangstick CLI

[All commands](../docs/en/commands.md) · [한국어](../docs/ko/commands.md)

The blocks below describe syntax. Replace placeholders and check the installed help before running a command.


## bangs studio spreadsheet batch lifecycle



```text
Usage: bangs studio spreadsheet batch lifecycle [--target TARGET] --event <json>
Access: [write]
Internal Bangs batch checkpoint callback for Spreadsheet document mutations; do not call directly.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --event  object; required — Bangs runtime lifecycle event.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio spreadsheet cell info



```text
Usage: bangs studio spreadsheet cell info [--target TARGET] --address <value>
Access: [read]
Inspect one A1 cell and return original input, calculated/display value, formula, style, note, merge range and value type.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --address  string; required — One A1 cell, optionally sheet-qualified such as Sheet1!B2.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio spreadsheet cell info 'ADDRESS'
```



## bangs studio spreadsheet column insert



```text
Usage: bangs studio spreadsheet column insert [--target TARGET] --column <value> [--sheet <value>]
Access: [write]
Insert one column before the letter such as C in the named or active sheet; do not replay to verify.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --column  string; required — Column letters such as C; insert one column before it.
  --sheet  string — Optional exact sheet name; defaults to the active sheet.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio spreadsheet column insert 'COLUMN'
```



## bangs studio spreadsheet column remove



```text
Usage: bangs studio spreadsheet column remove [--target TARGET] --column <value> [--sheet <value>]
Access: [write]
Delete the lettered column such as C in the named or active sheet, including its cell contents.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --column  string; required — Column letters such as C to delete.
  --sheet  string — Optional exact sheet name; defaults to the active sheet.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio spreadsheet column remove 'COLUMN'
```



## bangs studio spreadsheet doc info



```text
Usage: bangs studio spreadsheet doc info [--target TARGET]
Access: [read]
Read workbook title, canonical managed path, active sheet, selection, revision and unsaved-change state.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio spreadsheet export csv



```text
Usage: bangs studio spreadsheet export csv [--target TARGET] --path <value>
Access: [write]
Export the active sheet to a new .csv file without changing the active document path; return its canonical path.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --path  string; required — New managed destination path ending in .csv.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio spreadsheet export csv 'PATH'
```



## bangs studio spreadsheet export xlsx



```text
Usage: bangs studio spreadsheet export xlsx [--target TARGET] --path <value>
Access: [write]
Export the workbook to a new .xlsx file without changing the active document path; return its canonical path.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --path  string; required — New managed destination path ending in .xlsx.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio spreadsheet export xlsx 'PATH'
```



## bangs studio spreadsheet file open



```text
Usage: bangs studio spreadsheet file open [--target TARGET] --path <value>
Access: [write]
Open a managed .bsheet, .gridline, .xlsx, .xlsm, .csv or .tsv file in Studio Spreadsheet mode. XLSM imports saved cell results without running VBA; its source cannot be overwritten. Save a separate .bsheet or .xlsx copy.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --path  string; required — Managed Bangstick workspace path to a supported spreadsheet file.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio spreadsheet file open 'PATH'
```



## bangs studio spreadsheet find



```text
Usage: bangs studio spreadsheet find [--target TARGET] --query <value> [--sheet <value>] [--limit <number>]
Access: [read]
Search original input, displayed values and notes in the active or named sheet; return bounded previews for up to 500 matches and stop early when the limit is exceeded.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --query  string; required — Case-insensitive search text.
  --sheet  string — Optional exact sheet name; defaults to the active sheet.
  --limit  number — Maximum returned matches, integer 1..500; defaults to 200.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio spreadsheet find 'QUERY'
```



## bangs studio spreadsheet format



```text
Usage: bangs studio spreadsheet format [--target TARGET] --range <value> --style <json>
Access: [write]
Apply a style object to an A1 range: bold, italic, underline, fontSize, color, fill, align or format.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --range  string; required — A1 range to format.
  --style  object; required — Style object using supported keys: bold, italic, underline, fontSize, color, fill, align or format.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio spreadsheet formula



```text
Usage: bangs studio spreadsheet formula [--target TARGET] --address <value> --formula <value>
Access: [write]
Set a formula beginning with = in one A1 cell, recalculate and return its calculated value.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --address  string; required — One A1 cell, optionally sheet-qualified such as Sheet1!B2.
  --formula  string; required — Formula text beginning with =.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio spreadsheet get



```text
Usage: bangs studio spreadsheet get [--target TARGET] --range <value>
Access: [read]
Read calculated values and formulas, maximum 10000 cells.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --range  string; required — A1 range to read, optionally sheet-qualified such as Sheet1!A1:C10.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio spreadsheet get 'RANGE'
```



## bangs studio spreadsheet merge



```text
Usage: bangs studio spreadsheet merge [--target TARGET] --range <value>
Access: [write]
Merge an A1 cell range; reject protected sheets and overlaps with an existing merged range.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --range  string; required — A1 range to merge; overlapping existing merges are rejected.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio spreadsheet merge 'RANGE'
```



## bangs studio spreadsheet new



```text
Usage: bangs studio spreadsheet new [--target TARGET]
Access: [write]
Open a new blank Spreadsheet document inside Studio.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio spreadsheet range clear



```text
Usage: bangs studio spreadsheet range clear [--target TARGET] --range <value>
Access: [write]
Clear cell values and formulas in an A1 range, up to 200000 cells; reject protected sheets.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --range  string; required — A1 range whose values and formulas will be cleared.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio spreadsheet range clear 'RANGE'
```



## bangs studio spreadsheet range set



```text
Usage: bangs studio spreadsheet range set [--target TARGET] --range <value> [--path <value>] [--data <json>]
Access: [write]
Set an exact-sized range from a TSV workspace path or a JSON 2D data array. Maximum 200000 cells.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --range  string; required — Exact destination A1 range; dimensions must match the provided data.
  --path  string — Optional managed workspace path to a TSV file; provide path or data, not both.
  --data  array — Optional rectangular JSON 2D scalar array; provide data or path, not both.
  --json <object>  Use one JSON object instead of individual function arguments.
Example: bangs studio spreadsheet range set --json '{"range":"A1:B2","data":[["Name","Count"],["Example",1]]}'
```



## bangs studio spreadsheet recalc



```text
Usage: bangs studio spreadsheet recalc [--target TARGET]
Access: [write]
Invalidate formula caches, recalculate workbook cells and request a redraw; return workbook state.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio spreadsheet redo



```text
Usage: bangs studio spreadsheet redo [--target TARGET]
Access: [write]
Redo one undone workbook history step and report whether it changed; each call advances history once.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio spreadsheet row insert



```text
Usage: bangs studio spreadsheet row insert [--target TARGET] --index <number> [--sheet <value>]
Access: [write]
Insert one row before the 1-based index in the named or active sheet; do not replay to verify.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --index  number; required — 1-based row index; insert one row before this row.
  --sheet  string — Optional exact sheet name; defaults to the active sheet.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio spreadsheet row insert INDEX
```



## bangs studio spreadsheet row remove



```text
Usage: bangs studio spreadsheet row remove [--target TARGET] --index <number> [--sheet <value>]
Access: [write]
Delete one row at the 1-based index in the named or active sheet, including its cell contents.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --index  number; required — 1-based row index to delete.
  --sheet  string — Optional exact sheet name; defaults to the active sheet.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio spreadsheet row remove INDEX
```



## bangs studio spreadsheet save



```text
Usage: bangs studio spreadsheet save [--target TARGET]
Access: [write]
Save the active native Studio spreadsheet document through Studio's managed document lifecycle.

Subcommands:
  as  [write]  Save the active Studio spreadsheet workbook as a new native .bsheet document and make that…; bangs studio spreadsheet save as --help
Run `bangs studio spreadsheet save <command> --help` for subcommand options.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio spreadsheet save as



```text
Usage: bangs studio spreadsheet save as [--target TARGET] --path <value>
Access: [write]
Save the active Studio spreadsheet workbook as a new native .bsheet document and make that new file the active managed document.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --path  string; required — New managed destination path ending in .bsheet; an existing target is not overwritten.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio spreadsheet save as 'PATH'
```



## bangs studio spreadsheet set



```text
Usage: bangs studio spreadsheet set [--target TARGET] --address <value> --value <value>
Access: [write]
Set one A1 cell to text, a finite number or a boolean and return its calculated value; use --json to preserve the value type.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --address  string; required — One A1 cell, optionally sheet-qualified such as Sheet1!B2.
  --value  string | number | boolean; required — Cell scalar: text, finite number or boolean. Use --json for an exact JSON type; null, arrays and objects are rejected.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio spreadsheet sheet add



```text
Usage: bangs studio spreadsheet sheet add [--target TARGET] --name <value>
Access: [write]
Add a sheet with a unique name, up to 256 sheets; return the current workbook state.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --name  string; required — New unique sheet name, 1–31 characters.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio spreadsheet sheet add 'NAME'
```



## bangs studio spreadsheet sheet list



```text
Usage: bangs studio spreadsheet sheet list [--target TARGET]
Access: [read]
List sheet IDs and names, identifying the active sheet and protected sheets.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio spreadsheet sheet remove



```text
Usage: bangs studio spreadsheet sheet remove [--target TARGET] --name <value>
Access: [write]
Delete the named sheet and its contents; reject protected sheets and removal of the last sheet.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --name  string; required — Exact existing sheet name to delete.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio spreadsheet sheet remove 'NAME'
```



## bangs studio spreadsheet sheet rename



```text
Usage: bangs studio spreadsheet sheet rename [--target TARGET] --from <value> --to <value>
Access: [write]
Rename the sheet named from to the name to; reject protected sheets and invalid names.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --from  string; required — Exact existing sheet name to rename.
  --to  string; required — New unique sheet name, 1–31 characters.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio spreadsheet sheet select



```text
Usage: bangs studio spreadsheet sheet select [--target TARGET] --name <value>
Access: [write]
Make an existing sheet active by its exact name; does not change cell values.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --name  string; required — Exact existing sheet name to activate.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio spreadsheet sheet select 'NAME'
```



## bangs studio spreadsheet sheet stats



```text
Usage: bangs studio spreadsheet sheet stats [--target TARGET] [--sheet <value>]
Access: [read]
Read compact statistics for the active or named sheet: used range, stored/value/formula/style/note cells, merges, rules, charts, hidden rows, freezes, filters and protection.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --sheet  string — Optional exact sheet name; defaults to the active sheet.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio spreadsheet undo



```text
Usage: bangs studio spreadsheet undo [--target TARGET]
Access: [write]
Undo one workbook history step and report whether it changed; each call advances history once.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --json <object>  Use one JSON object instead of individual function arguments.
```



## bangs studio spreadsheet unmerge



```text
Usage: bangs studio spreadsheet unmerge [--target TARGET] --range <value>
Access: [write]
Remove merged regions overlapping the specified A1 range; reject protected sheets.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --range  string; required — A1 range whose overlapping merged regions will be removed.
  --json <object>  Use one JSON object instead of individual function arguments.
Positional form: bangs studio spreadsheet unmerge 'RANGE'
```



## bangs studio spreadsheet used range



```text
Usage: bangs studio spreadsheet used range [--target TARGET] [--sheet <value>]
Access: [read]
Read the active or named sheet's rectangular used range and basic stored/value/style cell counts without reading the whole range.
Options:
  --target TARGET  Select an exact running window from bangs ps. No auto-open or fallback when specified.
  --sheet  string — Optional exact sheet name; defaults to the active sheet.
  --json <object>  Use one JSON object instead of individual function arguments.
```
