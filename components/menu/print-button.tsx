"use client";

import { useT } from "next-i18next/client";

export function PrintButton() {
  const { t } = useT();
  return <button type="button" onClick={() => window.print()} className="rounded-full bg-[#09291c] px-5 py-2 text-xs font-semibold text-white">{t("print.action")}</button>;
}
