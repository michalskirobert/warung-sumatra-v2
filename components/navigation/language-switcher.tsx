"use client";

import { useChangeLanguage, useT } from "next-i18next/client";
import { languages } from "../../features/i18n/languages";

export function LanguageSwitcher() {
  const { t, i18n } = useT();
  const changeLanguage = useChangeLanguage("ws-language");
  return (
    <select
      aria-label={t("nav.language")}
      value={i18n.resolvedLanguage ?? i18n.language}
      onChange={(event) => void changeLanguage(event.target.value)}
      className="min-h-10 rounded-full border border-[#19392d]/20 bg-transparent px-2 text-xs font-semibold focus-visible:outline-2"
    >
      {languages.map(({ code, label }) => <option key={code} value={code} className="bg-[#f7f5ef] text-[#09291c]">{label}</option>)}
    </select>
  );
}
