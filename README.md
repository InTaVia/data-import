# intavia data import

this is a module to import local data into the [intavia frontend](https://github.com/InTaVia/web) using an excel template.

you can find more info about the project on the [intavia website](https://intavia.eu).

## template

An excel template (for the example of Duerer's biography) is in `public/data`.

More detailed information follows.

## how to use

how to use within the [intavia frontend](https://github.com/InTaVia/web) with FileReader (binary file):

```ts
import { importData } from "@intavia/data-import";

importData({
    file,
    onSuccess(data) {
        console.log(data.entities);
    },
    onError(error) {
        console.error(error);
    },
});
```

how to use within node with file buffer: see `scripts/xlsx2json2intavia.ts`; run with `npm run generate:xlsx2json2intavia`.
