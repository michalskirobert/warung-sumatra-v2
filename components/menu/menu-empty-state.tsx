"use client";

import { useT } from "next-i18next/client";

export function MenuEmptyState({ onClear }: { onClear: () => void }) {
  const { t } = useT();
  return (
    <div className="my-8 border-y border-[#19392d]/15 py-10 text-center">
      <h2 className="font-[family-name:var(--font-jakarta)] text-2xl font-bold tracking-tight">{t("menu.emptyTitle")}</h2>
      <p className="mt-3 text-sm text-[#506258]">{t("menu.emptyBody")}</p>
      <button onClick={onClear} className="mt-5 rounded-full bg-[#19392d] px-5 py-3 text-sm text-white">{t("menu.showAll")}</button>
    </div>
  );
}
