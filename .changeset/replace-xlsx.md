---
"@intavia/data-import": minor
---

Replace `xlsx`, which has known vulnerabilities, with `read-excel-file`. Cells which are formatted as date in Excel are now imported as ISO date, instead of the internal number used by Excel. `readDataFromXlsxWorkbook` now expects the result of the new `readXlsxFile` function. The package is now published as ES module only, and requires Node.js 22 or later.
