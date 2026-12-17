import source from "./data/menu.json";
import type { MenuCategory } from "./types";

export const categories: MenuCategory[] = source.menu as MenuCategory[];
export const allergens = source.allergens;
export const categoryDecorations: Record<string, string> = {
  bakmie: "lemongrass-bundle", nasi: "turmeric-galangal", dania: "red-chilies", zupy: "star-anise", przystawki: "fern-frond", tempura: "banana-leaves", napoje: "frangipani",
};

export function getExtras(category: MenuCategory): string[][] {
  return category.extras ?? categories.find((entry) => entry.id === category.extrasRef)?.extras ?? [];
}

export function normalize(value: string): string {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[łŁ]/g, "l").toLocaleLowerCase("pl").trim();
}

export function filterCatalog(query: string, catalog: MenuCategory[] = categories) {
  const normalized = normalize(query);
  return catalog.map((category) => {
    const matches = (item: string[]) => !normalized || normalize(item.join(" ")).includes(normalized);
    const categoryMatches = !normalized || normalize([category.title, category.subtitle, category.lead].join(" ")).includes(normalized);
    const items = category.items.filter((item) => categoryMatches || matches(item.filter((value): value is string => Boolean(value))));
    const extras = getExtras(category);
    const matchingExtras = extras.filter(matches);
    return { ...category, items: items.length || !matchingExtras.length ? items : category.items, displayedExtras: categoryMatches || items.length ? extras : matchingExtras };
  }).filter((category) => category.items.length || category.displayedExtras.length);
}

export function getCategory(id: string, catalog: MenuCategory[] = categories): MenuCategory {
  const category = catalog.find((entry) => entry.id === id);
  if (!category) throw new Error(`Unknown menu category: ${id}`);
  return category;
}
