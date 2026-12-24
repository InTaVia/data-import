# @intavia/data-import

## 0.3.1

### Patch Changes

- [#29](https://github.com/InTaVia/data-import/pull/29) [`93a90c3`](https://github.com/InTaVia/data-import/commit/93a90c36b3ddf99f1fcc57aa72dcc5de7c4daebe) Thanks [@stefanprobst](https://github.com/stefanprobst)! - Update `@intavia/api-client` to 0.2.0, which uses `zod` 4. Error messages for invalid entries have a different wording.

## 0.3.0

### Minor Changes

- [#27](https://github.com/InTaVia/data-import/pull/27) [`7fecbc8`](https://github.com/InTaVia/data-import/commit/7fecbc8569e19e4716f804567d420ab33e18ca5c) Thanks [@stefanprobst](https://github.com/stefanprobst)! - Replace `xlsx`, which has known vulnerabilities, with `read-excel-file`. Cells which are formatted as date in Excel are now imported as ISO date, instead of the internal number used by Excel. `readDataFromXlsxWorkbook` now expects the result of the new `readXlsxFile` function. The package is now published as ES module only, and requires Node.js 22 or later.

## 0.2.0

### Minor Changes

-   [`1b3c03d`](https://github.com/InTaVia/data-import/commit/1b3c03d284f9eaa64eca6234bbc833dfe501f89e) Thanks [@johannesliem](https://github.com/johannesliem)! - update of readme and master template

### Patch Changes

-   [`f3ae237`](https://github.com/InTaVia/data-import/commit/f3ae237846ba736a3c838eed0181798015ab5d0e) Thanks [@johannesliem](https://github.com/johannesliem)! - full set of biography properties now used

## 0.1.16

### Patch Changes

-   [`73a9758`](https://github.com/InTaVia/data-import/commit/73a9758079d0fcb6b6daa2739e548d0ed84ce7d0) Thanks [@johannesliem](https://github.com/johannesliem)! - biographies also for places, ch-objects, and groups

## 0.1.15

### Patch Changes

-   [`fd2fff5`](https://github.com/InTaVia/data-import/commit/fd2fff5ba4a5deec97b71984d3727b9a173fdc08) Thanks [@johannesliem](https://github.com/johannesliem)! - readJsonFile moved from main repo; upstreamEventIDs fixed; data templates updated

## 0.1.14

### Patch Changes

-   [`9bf9902`](https://github.com/InTaVia/data-import/commit/9bf99026275f38b7a59ce6f8b3c4e28e5d1e4dcf) Thanks [@samuelbeck](https://github.com/samuelbeck)! - Fix occupations mapping and remove ".json" suffix from idPrefixes

## 0.1.13

### Patch Changes

-   [`6d227ae`](https://github.com/InTaVia/data-import/commit/6d227ae99601515c1ff5141e0de9808e94e93452) Thanks [@johannesliem](https://github.com/johannesliem)! - fix isUpsream test

## 0.1.12

### Patch Changes

-   [`65ceaf8`](https://github.com/InTaVia/data-import/commit/65ceaf8a702ad55ffc00d74b969924f19fe094cc) Thanks [@johannesliem](https://github.com/johannesliem)! - fixed bug when reading last element of array (is Uptream test)

## 0.1.11

### Patch Changes

-   [`5cd19e3`](https://github.com/InTaVia/data-import/commit/5cd19e39909570bb1b1dbc9c891122cdc711290b) Thanks [@johannesliem](https://github.com/johannesliem)! - adding the option to add upstream ids to event tabels in xlsx template (as relatedEntity with some role)

## 0.1.10

### Patch Changes

-   [`19df52d`](https://github.com/InTaVia/data-import/commit/19df52d5f7fe4c36b925f7d89e17922108126721) Thanks [@johannesliem](https://github.com/johannesliem)! - updated linkedId mapping according to new data shape

## 0.1.9

### Patch Changes

-   [`a69c1fd`](https://github.com/InTaVia/data-import/commit/a69c1fd24a2b70f676401afcc28ac8b7573d1a73) Thanks [@johannesliem](https://github.com/johannesliem)! - trim occupations after splitting

## 0.1.8

### Patch Changes

-   [`ad550ed`](https://github.com/InTaVia/data-import/commit/ad550eda1ab5830a3bca831be9b091eb56af28cd) Thanks [@johannesliem](https://github.com/johannesliem)! - media resources without vocabulary generation

## 0.1.7

### Patch Changes

-   [`d3dcd5b`](https://github.com/InTaVia/data-import/commit/d3dcd5bb2937e172ac230c24940e6641ef5c6f1c) Thanks [@johannesliem](https://github.com/johannesliem)! - entities with more than one place are read corectly

## 0.1.6

### Patch Changes

-   [`0ca1d63`](https://github.com/InTaVia/data-import/commit/0ca1d6386061644f61fa27bf7681b87de20de297) Thanks [@johannesliem](https://github.com/johannesliem)! - fixing exported tags

## 0.1.5

### Patch Changes

-   [`78bd15d`](https://github.com/InTaVia/data-import/commit/78bd15d2ab8365ef01b290e53e2902cbb16ece78) Thanks [@johannesliem](https://github.com/johannesliem)! - tagging mechansim, missing provider fallback

## 0.1.4

### Patch Changes

-   [`a53e823`](https://github.com/InTaVia/data-import/commit/a53e8238b0bb11cdc14317a1d958e420be899a59) Thanks [@johannesliem](https://github.com/johannesliem)! - added media and biographies to duerer data and linked them to entities

-   [`14ca97a`](https://github.com/InTaVia/data-import/commit/14ca97acb7f08e2f555f1c71c992c585616bef29) Thanks [@johannesliem](https://github.com/johannesliem)! - added media and biography import

-   [`f37a28c`](https://github.com/InTaVia/data-import/commit/f37a28c0501365d4699e7123410e2a15002d9a63) Thanks [@johannesliem](https://github.com/johannesliem)! - adding wiki provider (in addtion to q) for related ids

## 0.1.3

### Patch Changes

-   [`d79c86a`](https://github.com/InTaVia/data-import/commit/d79c86a3f719a76f06aefb7a81808dfa200b70c5) Thanks [@johannesliem](https://github.com/johannesliem)! - vocabulary name->id in mapper, type, generation

-   [`16bd02d`](https://github.com/InTaVia/data-import/commit/16bd02dc102c15a23469144057a8eb3ef88589f1) Thanks [@johannesliem](https://github.com/johannesliem)! - replaced any slashes in ids

## 0.1.2

### Patch Changes

-   [`b151437`](https://github.com/InTaVia/data-import/commit/b151437ddcf062150c73bfb6d6aed0e3b7235c04) Thanks [@johannesliem](https://github.com/johannesliem)! - moved json generation from pseudo test to script setup

-   [`005c1db`](https://github.com/InTaVia/data-import/commit/005c1db357e36fdf325a71ccc17d5e0ee74be1b5) Thanks [@johannesliem](https://github.com/johannesliem)! - collection generation for all events+entities as well as for each event-page (events + involved entities)

## 0.1.1

### Patch Changes

-   [`d62c971`](https://github.com/InTaVia/data-import/commit/d62c971f153b31d4a2bbd5fecd3f72de527394d0) Thanks [@johannesliem](https://github.com/johannesliem)! - remove dist, update package + git files, added license + readme

-   [`392c650`](https://github.com/InTaVia/data-import/commit/392c6503725a9508bd7c2654cb4ccaf8e404c3d8) Thanks [@johannesliem](https://github.com/johannesliem)! - add initial project setup

-   [`3a3714e`](https://github.com/InTaVia/data-import/commit/3a3714ef0201bfc5ee77ca57298c18f0873419e6) Thanks [@johannesliem](https://github.com/johannesliem)! - inital code base
