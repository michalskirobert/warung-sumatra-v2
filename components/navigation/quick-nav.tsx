import Link from "next/link";
import Image from "next/image";

const links = [["Odkrywaj", "/#historia", "leaf"], ["Menu", "/menu", "menu"], ["Odwiedź nas", "/#kontakt", "map-pin"]];
export function QuickNav({ menu = false }: { menu?: boolean }) {
  return <nav aria-label="Szybka nawigacja" className="fixed inset-x-4 bottom-[max(10px,env(safe-area-inset-bottom))] z-40 mx-auto grid max-w-sm grid-cols-3 gap-1 rounded-2xl border border-white/15 bg-[#102c22]/95 p-1.5 text-center text-[11px] font-semibold text-[#f8f4eb] shadow-lg backdrop-blur md:hidden print:hidden">{links.map(([label,href,icon]) => <Link key={href} href={href} aria-current={menu && href === "/menu" ? "page" : undefined} className={`flex min-h-12 flex-col items-center justify-center gap-1 rounded-xl px-2 py-2 ${menu && href === "/menu" ? "bg-white/10 text-[#e5b76a]" : ""}`}><Image src={`/design/icons/${icon}.svg`} alt="" width={20} height={20} unoptimized className="brightness-0 invert"/>{label}</Link>)}</nav>;
}
