import type { Biography, Entity, Event, MediaResource, VocabularyEntry } from "@intavia/api-client";

import { readXlsxFile } from "./read-xlsx-file";
import { readDataFromXlsxWorkbook } from "./read-xlsx-workbook";
import { transformData } from "./transform-data";
import { TagCandidate } from "./types";

export interface CollectionCandidate {
    label: string;
    entities: Array<Entity["id"]>;
    events: Array<Event["id"]>;
}

export interface ImportData {
    entities?: Array<Entity>;
    events?: Array<Event>;
    media?: Array<MediaResource>;
    biographies?: Array<Biography>;
    vocabularies?: Record<string, Array<VocabularyEntry>>;
    unmappedEntries?: Array<unknown>;
    collections?: Record<string, CollectionCandidate>;
    tags?: Array<TagCandidate>;
    upstreamEntityIds?: Array<Entity["id"]>;
}

interface ImportDataParams {
    file: File;
    onSuccess: (data: ImportData) => void;
    onError: (error: string) => void;
    idPrefix?: string;
    collectionLabels?: Record<string, string>;
}

export function importData(params: ImportDataParams): void {
    const {
        file,
        onSuccess,
        onError,
        idPrefix = file.name.replace(/(\.xlsx|\.json)$/, ""),
        collectionLabels,
    } = params;

    readXlsxFile(file)
        .then((sheets) => {
            // each row of all sheets is imported to an json object
            const importedData = readDataFromXlsxWorkbook(sheets, idPrefix);
            return transformData({ input: importedData, idPrefix, collectionLabels });
        })
        .then(onSuccess, () => {
            onError("import error");
        });
}

export function readJsonFile(
    file: File,
    onSuccess: (data: ImportData) => void,
    onError: (error: string) => void,
) {
    const reader = new FileReader();
    reader.addEventListener("load", () => {
        const result = JSON.parse(reader.result as string) as ImportData;

        // add all entities to a new collection if dataset doesn't contain collections
        if (!result.collections || Object.keys(result.collections).length === 0) {
            const collectionName = file.name.replace(".json", "");
            result.collections = {
                collectionName: {
                    label: collectionName,
                    entities: result.entities
                        ? result.entities.map((entity) => {
                              return entity.id;
                          })
                        : [],
                    events: result.events
                        ? result.events.map((event) => {
                              return event.id;
                          })
                        : [],
                },
            };
        }

        onSuccess(result);
    });

    reader.onerror = () => {
        onError("import error");
    };

    reader.readAsText(file);
}
