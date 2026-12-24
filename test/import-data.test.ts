import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { test } from "node:test";

import * as XLSX from "xlsx";

import { convertDataset, datasets, fixturesFolder } from "../scripts/datasets";
import { readDataFromXlsxWorkbook, transformData } from "../src";

for (const dataset of datasets) {
    test(`converts ${dataset.fileName}`, async () => {
        const data = await convertDataset(dataset);
        const fixture = await readFile(join(fixturesFolder, `${dataset.idPrefix}.json`), "utf-8");
        /** Properties which are `undefined` are not included in json. */
        assert.deepEqual(JSON.parse(JSON.stringify(data)), JSON.parse(fixture));
        assert.deepEqual(data.unmappedEntries, []);
    });
}

function convertRows(sheetName: string, rows: Array<Record<string, unknown>>) {
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, XLSX.utils.json_to_sheet(rows), sheetName);
    const input = readDataFromXlsxWorkbook(workbook, "test");
    return transformData({ input, idPrefix: "test" });
}

test("converts persons with occupations", () => {
    const data = convertRows("person", [
        { id: "p-1", label: "Ada", kind: "person", occupations: "writer;mathematician" },
    ]);
    assert.deepEqual(data.unmappedEntries, []);
    assert.equal(data.entities?.length, 1);
    assert.equal(data.entities[0]?.id, "test-p-1");
});

test("reports invalid entries", () => {
    const data = convertRows("place", [
        { id: "l-1", label: "Nowhere", kind: "place", latitude: "north", longitude: "west" },
    ]);
    assert.equal(data.entities?.length, 0);
    assert.equal(data.unmappedEntries?.length, 1);
});
