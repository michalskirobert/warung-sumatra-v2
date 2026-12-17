import { getT } from "../../features/i18n/server";
import Image from "next/image";
import Link from "next/link";
import { LanguageSwitcher } from "../navigation/language-switcher";
import { MobileNav } from "../navigation/mobile-nav";

export async function SiteHeader({ solid = false, menu = false }: { solid?: boolean; menu?: boolean }) {
  const { t } = await getT();
  return <header className={`${solid ? "border-[#09291c]/15 bg-[#f9f5e9] text-[#09291c]" : "border-white/15 bg-[#071e17] text-[#f8f4eb]"} sticky top-0 z-40 border-b print:hidden`}><div className="mx-auto flex max-w-[1600px] items-center justify-between h-16 gap-4 px-5 sm:px-8 lg:px-12"><Link href="/" aria-label={t("nav.homeLabel")} className="flex shrink-0 items-center gap-2"><Image src="/logo/red_logo_comprassed.png" alt="" width={44} height={44} className="h-11 w-11 rounded-full bg-[#f9f5e9] object-contain p-1" preload/><span className="text-[10px] font-semibold tracking-[.14em] sm:text-xs">WARUNG <strong>SUMATRA</strong><small className="mt-1 block text-[8px] font-normal tracking-[.18em] opacity-80">INDONESIAN KITCHEN</small></span></Link><nav aria-label={t("nav.main")} className="hidden items-center gap-6 text-sm font-medium md:flex lg:gap-5"><Link href="/#historia" className="hover:underline">{t("nav.story")}</Link><Link href="/#specjalnosci" className="hover:underline">{t("nav.flavours")}</Link><Link href="/menu" aria-current={menu ? "page" : undefined} className={menu ? "border-b-2 border-[#a75238] pb-1 font-bold" : "hover:underline"}>{t("nav.menu")}</Link><Link href="/#kontakt" className="hover:underline">{t("nav.contact")}</Link></nav><Link href="/menu" className={`hidden rounded-full px-5 py-3 text-xs font-semibold md:inline-flex ${solid ? "bg-[#09291c] text-white hover:bg-[#174b36]" : "bg-[#f9f5e9] text-[#09291c] hover:bg-[#e5b76a]"}`}>{t("nav.seeMenu")}</Link><div className="flex shrink-0 items-center gap-2"><LanguageSwitcher /><MobileNav solid={solid}/></div></div></header>;
}
