import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const ts = require("typescript");
const catalogPath = fileURLToPath(new URL("../features/menu/catalog.ts", import.meta.url));
const catalogModule = { exports: {} };
const compile = ts.transpileModule(readFileSync(catalogPath, "utf8"), {
  fileName: catalogPath,
  compilerOptions: { module: ts.ModuleKind.CommonJS, esModuleInterop: true, target: ts.ScriptTarget.ES2022 },
});
new Function("require", "module", "exports", compile.outputText)(createRequire(catalogPath), catalogModule, catalogModule.exports);
const { categories, getExtras, filterCatalog, normalize } = catalogModule.exports;
const source = require("../features/menu/data/menu.json");

test("all seven categories and 52 source items are retained", () => {
  assert.equal(categories.length, 7);
  assert.equal(categories.reduce((sum, category) => sum + category.items.length, 0), 52);
  assert.equal(new Set(categories.map((category) => category.id)).size, 7);
  for (const category of categories) {
    if (category.id === "bakmie" || category.id === "nasi") continue;
    for (const item of category.items) assert.match(item[1], /^\d+\s?zł$/);
  }
});

test("shared extras expose Timur for both noodle and rice dishes", () => {
  for (const id of ["bakmie", "nasi"]) {
    const category = categories.find((entry) => entry.id === id);
    assert.deepEqual(getExtras(category).find(([name]) => name === "Timur"), ["Timur", "40 zł"]);
  }
  assert.equal(categories.find((category) => category.id === "dania").items.find(([name]) => name === "Dorada timur")[1], "46 zł");
});

test("search folds Polish diacritics, name and description", () => {
  assert.equal(normalize("  ŁÓDŹ ŻÓŁĆ  "), "lodz zolc");
  assert.ok(filterCatalog("baklazan").some((group) => group.items.some(([name]) => name === "Bakłażan rendang")));
  assert.ok(filterCatalog("bulion wolowy").some((group) => group.id === "zupy"));
  assert.ok(filterCatalog("timur").some((group) => group.id === "nasi"));
  assert.equal(filterCatalog("no-such-dish-xyz").length, 0);
  assert.equal(filterCatalog("").length, 7);
  assert.equal(filterCatalog("  ").length, 7);
});

test("unconfirmed hours and unexplained allergen codes are withheld", () => {
  assert.equal(source.hours, undefined);
  assert.ok(getExtras(categories.find((category) => category.id === "tempura")).some(([name]) => name.includes("Kacang") && name.includes("do potwierdzenia") && !name.includes("15")));
});

test("original catalog items are unchanged when template is present", { skip: !existsSync(new URL("../szablon/prototype/source-data.json", import.meta.url)) }, () => {
  const template = require("../szablon/prototype/source-data.json");
  assert.deepEqual(categories.map(({ id, items }) => ({ id, items })), template.menu.map(({ id, items }) => ({ id, items })));
});

test("every category decoration, photo and font used by the app exists", () => {
  const publicFile = (name) => existsSync(new URL(`../public/${name}`, import.meta.url));
  for (const name of Object.values(catalogModule.exports.categoryDecorations)) assert.ok(publicFile(`design/botanical/${name}.svg`));
  for (const name of ["foods/dorada.jpeg", "foods/kalaskan.jpeg", "foods/bakłażan_rendang.jpeg", "fonts/inter-variable.woff2", "fonts/eb-garamond.ttf", "logo/red_logo_comprassed.png"]) assert.ok(publicFile(name), name);
  assert.equal(readFileSync(new URL("../app/globals.css", import.meta.url), "utf8").trim(), '@import "tailwindcss";');
});
