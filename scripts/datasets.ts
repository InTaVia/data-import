import { readFile } from "node:fs/promises";
import { join } from "node:path";

import * as XLSX from "xlsx";

import { type ImportData, readDataFromXlsxWorkbook, transformData } from "../src";

interface Dataset {
    fileName: string;
    idPrefix: string;
    collectionLabels?: Record<string, string>;
}

/** Example datasets in `public/data`, from which the fixtures in `public/fixtures` are generated. */
export const datasets: Array<Dataset> = [
    {
        fileName: "data-duerer_english.xlsx",
        idPrefix: "duerer",
        collectionLabels: {
            all: "Albrecht Dürer",
            "event-dürer-macro": "Albrecht Dürer Makro Biographie",
            "event-dürer-reise-niederlande": "Albrecht Dürer Reise Niederlande",
            "event-cho": "Objekte Reise Niederlande",
        },
    },
    { fileName: "data-vergerio.xlsx", idPrefix: "vergerio" },
    { fileName: "data-hofburg.xlsx", idPrefix: "hofburg" },
    { fileName: "data-zens.xlsx", idPrefix: "zens" },
    { fileName: "data-tuusula-places.xlsx", idPrefix: "tuusula" },
    { fileName: "data-ernest-adamic.xlsx", idPrefix: "adamic-ernest" },
];

export const fixturesFolder = join(process.cwd(), "public", "fixtures");

export async function convertDataset(dataset: Dataset): Promise<ImportData> {
    const { fileName, idPrefix, collectionLabels } = dataset;
    const buffer = await readFile(join(process.cwd(), "public", "data", fileName));
    const workbook = XLSX.read(buffer, { type: "buffer" });
    const input = readDataFromXlsxWorkbook(workbook, idPrefix);
    return transformData({ input, idPrefix, collectionLabels });
}
