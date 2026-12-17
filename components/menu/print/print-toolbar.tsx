import Link from "next/link";
import { PrintButton } from "../print-button";

export function PrintToolbar() {
  return (
    <div className="mx-auto mb-6 max-w-[210mm] print:hidden"><div className="flex flex-wrap items-center justify-between gap-4"><div><Link href="/menu" className="text-xs font-semibold text-[#91482e]">← Wróć do menu</Link><h1 className="mt-2 font-[family-name:var(--font-eb-garamond)] text-4xl">Menu do druku</h1></div><PrintButton/></div><p className="mt-3 text-sm text-[#48544c]">Wybierz format A4, skalę 100%, marginesy około 10 mm i wyłącz nagłówki oraz stopki przeglądarki.</p></div>
  );
}
