import readExcelFile from "read-excel-file/universal-single-thread";

export interface XlsxSheet {
    name: string;
    /** One object per non-empty row, with column headers as keys. Empty cells are not included. */
    rows: Array<Record<string, unknown>>;
}

export async function readXlsxFile(
    file: ArrayBuffer | Blob | Uint8Array,
): Promise<Array<XlsxSheet>> {
    const sheets = await readExcelFile(file, { trim: false });

    return sheets.map(({ sheet: name, data }) => {
        const [headers = [], ...rows] = data;

        return {
            name,
            rows: rows
                .map((row) => {
                    return Object.fromEntries(
                        headers.flatMap((header, index) => {
                            const value = row[index];
                            if (header == null || value == null) return [];
                            return [[String(header), toCellValue(value)]];
                        }),
                    );
                })
                .filter((row) => Object.keys(row).length > 0),
        };
    });
}

/** Cells which are formatted as date in excel are converted to an iso date, e.g. "1918-11-12". */
function toCellValue(value: unknown): unknown {
    return value instanceof Date ? value.toISOString().slice(0, 10) : value;
}
