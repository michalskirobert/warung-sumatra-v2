import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const load = (locale) => JSON.parse(readFileSync(new URL(`../features/i18n/messages/${locale}.json`, import.meta.url), "utf8"));
const source = JSON.parse(readFileSync(new URL("../features/menu/data/menu.json", import.meta.url), "utf8"));

test("all three locales contain identical translation keys", () => {
  const pl = load("pl");
  for (const locale of ["en", "id"]) {
    const translations = load(locale);
    assert.deepEqual(Object.keys(translations).sort(), Object.keys(pl).sort());
    assert.ok(Object.values(translations).every((value) => typeof value === "string" && value.trim()));
  }
});

test("each dish, topping and allergen has a translation", () => {
  for (const locale of ["pl", "en", "id"]) {
    const dictionary = load(locale);
    for (const category of source.menu) {
      const prefix = `catalog.${category.id}`;
      assert.ok(dictionary[`${prefix}.title`]);
      category.items.forEach((item, index) => {
        assert.ok(dictionary[`${prefix}.items.${index}.name`]);
        if (item[2]) assert.ok(dictionary[`${prefix}.items.${index}.description`]);
      });
      category.extras?.forEach((_, index) => assert.ok(dictionary[`${prefix}.extras.${index}`]));
    }
    source.allergens.forEach((_, index) => assert.ok(dictionary[`catalog.allergens.${index}`]));
  }
});
