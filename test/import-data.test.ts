import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { test } from "node:test";

import { convertDataset, datasets, fixturesFolder } from "../scripts/datasets";
import { importData, type ImportData, readDataFromXlsxWorkbook, transformData } from "../src";

for (const dataset of datasets) {
    test(`converts ${dataset.fileName}`, async () => {
        const data = await convertDataset(dataset);
        const fixture = await readFile(join(fixturesFolder, `${dataset.idPrefix}.json`), "utf-8");
        /** Properties which are `undefined` are not included in json. */
        assert.deepEqual(JSON.parse(JSON.stringify(data)), JSON.parse(fixture));
        assert.deepEqual(data.unmappedEntries, []);
    });
}

function convertRows(name: string, rows: Array<Record<string, unknown>>) {
    const input = readDataFromXlsxWorkbook([{ name, rows }], "test");
    return transformData({ input, idPrefix: "test" });
}

function importFile(file: File) {
    return new Promise<ImportData>((resolve, reject) => {
        importData({
            file,
            onSuccess: resolve,
            onError(message) {
                reject(new Error(message));
            },
        });
    });
}

test("imports dates", async () => {
    const buffer = await readFile("public/data/data-hofburg.xlsx");
    const data = await importFile(new File([buffer], "hofburg.xlsx"));
    /** Cell is formatted as date in excel. */
    const event = data.events?.find((event) => event.id === "hofburg-GIE01");
    assert.equal(event?.startDate, "1918-11-12");
    /** Cell contains text. */
    const other = data.events?.find((event) => event.id === "hofburg-CHE69");
    assert.equal(other?.startDate, "1898-01-01");
});

test("reports files which cannot be read", async () => {
    await assert.rejects(importFile(new File(["invalid"], "invalid.xlsx")), /import error/);
});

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
