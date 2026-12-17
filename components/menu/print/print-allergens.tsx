import { getT } from "../../../features/i18n/server";
import { localizeAllergens } from "../../../features/menu/localized-catalog";

export async function PrintAllergens() {
  const { t } = await getT();
  return (
    <section className="mt-6 break-inside-avoid border-t border-[#09291c]/30 pt-4 print:mt-[4mm] print:pt-[3mm]"><h3 className="font-[family-name:var(--font-eb-garamond)] text-3xl print:text-[19pt]">{t("allergy.title")}</h3><p className="mt-1 text-xs print:text-[8.7pt]">{t("allergy.lead")}</p><ul className="mt-3 grid gap-x-5 gap-y-1 text-[11px] sm:grid-cols-2 print:mt-[2mm] print:grid-cols-2 print:text-[8.5pt]">{localizeAllergens(t).map((allergen) => <li key={allergen}>{allergen}</li>)}</ul><p className="mt-3 text-[11px] leading-snug text-[#48544c] print:text-[8.5pt]">{t("allergy.printWarning")}</p></section>
  );
}
