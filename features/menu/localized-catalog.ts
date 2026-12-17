import type { TFunction } from "i18next";
import { allergens, categories } from "./catalog";
import type { MenuCategory, MenuItem } from "./types";

export function localizeCatalog(t: TFunction): MenuCategory[] {
  return categories.map((category) => {
    const key = `catalog.${category.id}`;
    const extrasCategory = category.extrasRef
      ? categories.find((entry) => entry.id === category.extrasRef)
      : category;
    return {
      ...category,
      title: t(`${key}.title`),
      subtitle: category.subtitle ? t(`${key}.subtitle`) : undefined,
      lead: category.lead ? t(`${key}.lead`) : undefined,
      extrasTitle: category.extrasTitle ? t(`${key}.extrasTitle`) : undefined,
      items: category.items.map((item, index): MenuItem => {
        const [name, price, description, photo] = item;
        return [t(`${key}.items.${index}.name`, { defaultValue: name }), price, description ? t(`${key}.items.${index}.description`) : undefined, photo];
      }),
      extras: extrasCategory?.extras?.map(([name, ...rest], index) => [
        t(`catalog.${extrasCategory.id}.extras.${index}`, { defaultValue: name }),
        ...rest,
      ]),
    };
  });
}

export function localizeAllergens(t: TFunction): string[] {
  return allergens.map((value, index) => t(`catalog.allergens.${index}`, { defaultValue: value }));
}
