"use client";

import { useT } from "next-i18next/client";

import { localizeAllergens } from "../../features/menu/localized-catalog";

export function MenuAllergens() {
  const { t } = useT();
  return (<section className="mt-9 border-t border-[#19392d]/25 pt-8"><h2 className="font-[family-name:var(--font-jakarta)] text-2xl font-bold tracking-tight">{t("allergy.title")}</h2><p className="mt-3 text-sm leading-6 text-[#506258]">{t("allergy.lead")}</p><ul className="mt-5 grid gap-x-8 gap-y-2 text-sm sm:grid-cols-2">{localizeAllergens(t).map((allergen) => <li key={allergen}>{allergen}</li>)}</ul><p className="mt-5 text-sm leading-6 text-[#506258]">{t("allergy.warning")}</p></section>);
}
