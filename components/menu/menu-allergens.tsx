import { allergens } from "../../features/menu/catalog";

export function MenuAllergens() {
  return (<section className="mt-9 border-t border-[#09291c]/25 pt-8"><h2 className="font-[family-name:var(--font-eb-garamond)] text-4xl">Alergeny i oznaczenia</h2><p className="mt-3 text-sm leading-6 text-[#48544c]">Numery w nawiasach przy daniach odnoszą się do poniższej listy.</p><ul className="mt-5 grid gap-x-8 gap-y-2 text-sm sm:grid-cols-2">{allergens.map((allergen) => <li key={allergen}>{allergen}</li>)}</ul><p className="mt-5 text-sm leading-6 text-[#48544c]">Oznaczenia sosu Kacang wymagają potwierdzenia. W przypadku alergii potwierdź skład z obsługą przed zamówieniem.</p></section>);
}
