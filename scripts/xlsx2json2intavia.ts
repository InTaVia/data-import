import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

import { keyBy } from "@stefanprobst/key-by";

import { convertDataset, datasets, fixturesFolder } from "./datasets";

async function writeJson(fileName: string, data: unknown) {
    await writeFile(join(fixturesFolder, fileName), JSON.stringify(data), {
        encoding: "utf-8",
    });
}

await mkdir(fixturesFolder, { recursive: true });

for (const dataset of datasets) {
    const { idPrefix } = dataset;
    const data = await convertDataset(dataset);
    await writeJson(`${idPrefix}.json`, data);
    await writeJson(`${idPrefix}-by-id.json`, {
        ...data,
        entities: keyBy(data.entities ?? [], (entity) => entity.id),
        events: keyBy(data.events ?? [], (event) => event.id),
    });
    console.log(`Successfully generated data [${idPrefix}].`);
}
