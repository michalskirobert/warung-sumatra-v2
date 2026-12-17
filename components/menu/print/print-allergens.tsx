import { allergens } from "../../../features/menu/catalog";

export function PrintAllergens() {
  return (
    <section className="mt-6 break-inside-avoid border-t border-[#09291c]/30 pt-4 print:mt-[4mm] print:pt-[3mm]"><h3 className="font-[family-name:var(--font-eb-garamond)] text-3xl print:text-[19pt]">Alergeny i oznaczenia</h3><p className="mt-1 text-xs print:text-[8.7pt]">Numery w nawiasach przy daniach odnoszą się do poniższej listy.</p><ul className="mt-3 grid gap-x-5 gap-y-1 text-[11px] sm:grid-cols-2 print:mt-[2mm] print:grid-cols-2 print:text-[8.5pt]">{allergens.map((allergen) => <li key={allergen}>{allergen}</li>)}</ul><p className="mt-3 text-[11px] leading-snug text-[#48544c] print:text-[8.5pt]">Oznaczenia sosu Kacang wymagają potwierdzenia. W przypadku alergii potwierdź skład z obsługą.</p></section>
  );
}
