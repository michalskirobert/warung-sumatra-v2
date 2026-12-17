import { getT } from "../../../features/i18n/server";
import Link from "next/link";
import { LanguageSwitcher } from "../../navigation/language-switcher";
import { PrintButton } from "../print-button";

export async function PrintToolbar() {
  const { t } = await getT();
  return (
    <div className="mx-auto mb-6 max-w-[210mm] print:hidden"><div className="flex flex-wrap items-center justify-between gap-4"><div><Link href="/menu" className="text-xs font-semibold text-[#91482e]">{t("print.back")}</Link><h1 className="mt-2 font-[family-name:var(--font-eb-garamond)] text-4xl">{t("print.title")}</h1></div><div className="flex items-center gap-2"><LanguageSwitcher /><PrintButton/></div></div><p className="mt-3 text-sm text-[#48544c]">{t("print.instructions")}</p></div>
  );
}
