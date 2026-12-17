import { getCategory } from "../../features/menu/catalog";
import { PrintItems } from "./print/print-items";
import { PrintCategory } from "./print/print-category";
import { PrintSheet } from "./print/print-sheet";
import { PrintAllergens } from "./print/print-allergens";
import { PrintToolbar } from "./print/print-toolbar";

const columns = "grid gap-6 sm:grid-cols-2 sm:gap-8 print:grid-cols-2 print:gap-[9mm]";

export default function PrintableMenuPage() {
  const mains = getCategory("dania");
  const split = Math.ceil(mains.items.length / 2);
  return <main id="main-content" className="min-h-screen bg-[#e9e7dc] px-3 py-6 text-[#17251d] sm:px-6 print:min-h-0 print:bg-white print:p-0"><PrintToolbar /><div className="mx-auto grid max-w-[210mm] gap-5 print:block print:max-w-none"><PrintSheet number={1} title="Bakmie & Nasi Goreng" lead="Dwa klasyki indonezyjskiej kuchni. Wybierz bazę i dodatki."><div className={columns}><PrintCategory category={getCategory("bakmie")}/><PrintCategory category={getCategory("nasi")}/></div></PrintSheet><PrintSheet number={2} title="Dania z charakterem" lead="Autentyczne smaki Sumatry i innych regionów Indonezji."><div className="flex justify-between border-y border-[#09291c]/25 py-3 font-semibold"><span>INNE DANIA</span><span>{mains.items.length} POZYCJI</span></div><div className={columns}><PrintItems items={mains.items.slice(0,split)}/><PrintItems items={mains.items.slice(split)}/></div><p className="mt-7 border-l-2 border-[#44694c] bg-[#e8ebdf] p-4 leading-relaxed">Warung Sumatra · kuchnia pełna rempah — aromatycznych przypraw Indonezji.</p></PrintSheet><PrintSheet number={3} title="Na dobry początek" lead="Przystawki, tempura i aromatyczne sosy."><div className={columns}><PrintCategory category={getCategory("przystawki")}/><PrintCategory category={getCategory("tempura")}/></div></PrintSheet><PrintSheet number={4} title="Zupy, napoje i alergeny" lead="Wszystko, co warto wiedzieć przed zamówieniem."><div className={columns}><PrintCategory category={getCategory("zupy")}/><PrintCategory category={getCategory("napoje")}/></div><PrintAllergens /></PrintSheet></div></main>;
}
