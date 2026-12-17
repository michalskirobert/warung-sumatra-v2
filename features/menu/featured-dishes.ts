import { categories } from "./catalog";

const photographs = [
  { index: 0, image: "/foods/dorada.jpeg", label: "featured.fish" },
  { index: 6, image: "/foods/kalaskan.jpeg", label: "featured.chicken" },
  { index: 9, image: "/foods/bakłażan_rendang.jpeg", label: "featured.plants" },
] as const;

export const featuredDishes = photographs.map((photo) => ({
  ...photo,
  price: categories.find((category) => category.id === "dania")?.items[photo.index]?.[1],
  nameKey: `catalog.dania.items.${photo.index}.name`,
}));
