import { getT } from "../../features/i18n/server";
import { localizeCatalog } from "../../features/menu/localized-catalog";
import { getCategory } from "../../features/menu/catalog";
import { PrintItems } from "./print/print-items";
import { PrintCategory } from "./print/print-category";
import { PrintSheet } from "./print/print-sheet";
import { PrintAllergens } from "./print/print-allergens";
import { PrintToolbar } from "./print/print-toolbar";

const columns = "grid gap-6 sm:grid-cols-2 sm:gap-8 print:grid-cols-2 print:gap-[9mm]";

export default async function PrintableMenuPage() {
  const { t } = await getT();
  const catalog = localizeCatalog(t);
  const mains = getCategory("dania", catalog);
  const split = Math.ceil(mains.items.length / 2);
  return <main id="main-content" className="min-h-screen bg-[#e9e7dc] px-3 py-6 text-[#17251d] sm:px-6 print:min-h-0 print:bg-white print:p-0"><PrintToolbar /><div className="mx-auto grid max-w-[210mm] gap-5 print:block print:max-w-none"><PrintSheet number={1} title={t("print.sheet1.title")} lead={t("print.sheet1.lead")}><div className={columns}><PrintCategory category={getCategory("bakmie", catalog)}/><PrintCategory category={getCategory("nasi", catalog)}/></div></PrintSheet><PrintSheet number={2} title={t("print.sheet2.title")} lead={t("print.sheet2.lead")}><div className="flex justify-between border-y border-[#09291c]/25 py-3 font-semibold"><span>{t("print.other")}</span><span>{t("print.count", { count: mains.items.length })}</span></div><div className={columns}><PrintItems items={mains.items.slice(0,split)}/><PrintItems items={mains.items.slice(split)}/></div><p className="mt-7 border-l-2 border-[#44694c] bg-[#e8ebdf] p-4 leading-relaxed">{t("print.note")}</p></PrintSheet><PrintSheet number={3} title={t("print.sheet3.title")} lead={t("print.sheet3.lead")}><div className={columns}><PrintCategory category={getCategory("przystawki", catalog)}/><PrintCategory category={getCategory("tempura", catalog)}/></div></PrintSheet><PrintSheet number={4} title={t("print.sheet4.title")} lead={t("print.sheet4.lead")}><div className={columns}><PrintCategory category={getCategory("zupy", catalog)}/><PrintCategory category={getCategory("napoje", catalog)}/></div><PrintAllergens /></PrintSheet></div></main>;
}
