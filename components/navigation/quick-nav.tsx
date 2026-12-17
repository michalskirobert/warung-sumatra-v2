import { getT } from "../../features/i18n/server";
import Link from "next/link";
import Image from "next/image";

const links = [["nav.explore", "/#historia", "leaf"], ["nav.menu", "/menu", "menu"], ["nav.visit", "/#kontakt", "map-pin"]];
export async function QuickNav({ menu = false }: { menu?: boolean }) {
  const { t } = await getT();
  return <nav aria-label={t("nav.quick")} className="fixed inset-x-4 bottom-[max(10px,env(safe-area-inset-bottom))] z-40 mx-auto grid max-w-sm grid-cols-3 gap-1 rounded-full border border-white/15 bg-[#19392d] p-1.5 text-center text-[11px] font-semibold text-[#f8f4eb] shadow-lg md:hidden print:hidden">{links.map(([label,href,icon]) => <Link key={href} href={href} aria-current={menu && href === "/menu" ? "page" : undefined} className={`flex min-h-12 flex-col items-center justify-center gap-1 rounded-full px-2 py-2 ${menu && href === "/menu" ? "bg-white/10 text-[#e5b76a]" : ""}`}><Image src={`/design/icons/${icon}.svg`} alt="" width={20} height={20} unoptimized className="brightness-0 invert"/>{t(label)}</Link>)}</nav>;
}
