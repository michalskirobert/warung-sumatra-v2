"use client";

import { useT } from "next-i18next/client";

export function MenuEmptyState({ onClear }: { onClear: () => void }) {
  const { t } = useT();
  return (
    <div className="my-8 border-y border-[#09291c]/15 py-10 text-center">
      <h2 className="font-[family-name:var(--font-eb-garamond)] text-4xl">{t("menu.emptyTitle")}</h2>
      <p className="mt-3 text-sm text-[#48544c]">{t("menu.emptyBody")}</p>
      <button onClick={onClear} className="mt-5 rounded-full bg-[#09291c] px-5 py-3 text-sm text-white">{t("menu.showAll")}</button>
    </div>
  );
}
