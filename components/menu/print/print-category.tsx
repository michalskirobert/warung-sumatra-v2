import { getT } from "../../../features/i18n/server";
import { getExtras } from "../../../features/menu/catalog";
import type { MenuCategory } from "../../../features/menu/types";
import { PrintItems } from "./print-items";

export async function PrintCategory({ category }: { category: MenuCategory }) {
  const { t } = await getT();
  const extras = getExtras(category);
  return <section className="min-w-0 border-t border-[#09291c]/25 pt-4 print:pt-[3mm]"><h3 className="font-[family-name:var(--font-eb-garamond)] text-3xl leading-tight print:text-[20pt]">{category.title}</h3>{category.subtitle && <p className="mb-3 text-xs leading-snug text-[#48544c] print:mb-[2mm] print:text-[8.7pt]">{category.subtitle}</p>}<PrintItems items={category.items}/>{extras.length > 0 && <div className="mt-4 break-inside-avoid rounded-sm bg-[#e8ebdf] p-3 print:mt-[3mm] print:p-[2.4mm]"><h4 className="mb-2 font-[family-name:var(--font-eb-garamond)] text-xl font-semibold print:mb-[1mm] print:text-[12pt]">{category.extrasTitle ?? t("print.extras")}</h4>{extras.map(([name,price]) => <p key={name} className="flex justify-between gap-2 border-b border-[#09291c]/10 py-1 text-[11px] leading-tight print:py-[.75mm] print:text-[8.7pt]"><span>{name}</span>{price && <strong className="shrink-0 text-[#91482e]">{price}</strong>}</p>)}</div>}</section>;
}

