import { defineConfig } from "tsdown";

export default defineConfig({
    /**
     * Fixed versions of `xlsx` are not published to npm, only to `https://cdn.sheetjs.com`. It is
     * bundled, so users of this package don't need to install it from there.
     */
    deps: { alwaysBundle: ["xlsx"] },
    dts: true,
    entry: ["./src/index.ts"],
    fixedExtension: false,
    format: ["esm"],
    platform: "neutral",
    target: "es2021",
});
