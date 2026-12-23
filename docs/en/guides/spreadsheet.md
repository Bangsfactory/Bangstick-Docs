# Check a worksheet total and export a CSV

Review the active worksheet without reading a whole workbook into context. Work on a copy for the optional formula step.

> Check B2 through B6 and put the total in B7 only if B7 is empty.

## Confirm the sheet

In Studio select the correct worksheet. Check its name, used range and destination cell. Replace TARGET with the current ID.

```bash
bangs studio spreadsheet doc info --target TARGET
bangs studio spreadsheet used range --target TARGET
bangs studio spreadsheet get --target TARGET --range B2:B7
```

## Write and verify

Stop if B7 contains a value or formula. If the five cells contain 10, 20, 30, 40 and 50, the example below should return 150. Compare the result with the sum of the original values.

```bash
bangs studio spreadsheet formula --target TARGET --address B7 --formula '=SUM(B2:B6)'
bangs studio spreadsheet get --target TARGET --range B7
```

## Export the active sheet

Pick a new .csv path. Keep the workbook if you need formulas, styling or additional worksheets.

```bash
bangs studio spreadsheet export csv --target TARGET --path "OUTPUT.csv"
```

Open the returned CSV and check the first row and the total.
