import Image from "next/image";
import Link from "next/link";
import { getT } from "../../features/i18n/server";
import { LanguageSwitcher } from "../navigation/language-switcher";
import { MobileNav } from "../navigation/mobile-nav";

export async function SiteHeader({ menu = false }: { solid?: boolean; menu?: boolean }) {
  const { t } = await getT();
  return (
    <header className="sticky top-0 z-40 border-b border-[#19392d]/10 bg-[#f7f5ef] text-[#19392d] print:hidden">
      <div className="mx-auto flex h-16 max-w-[1536px] items-center justify-between gap-2 px-4 sm:gap-5 sm:px-8 lg:px-12">
        <Link href="/" aria-label={t("nav.homeLabel")} className="flex min-w-0 items-center gap-2">
          <Image src="/logo/red_logo_comprassed.png" alt="" width={44} height={44} className="size-10 shrink-0 object-contain" />
          <span className="font-[family-name:var(--font-jakarta)] text-[13px] font-extrabold leading-tight tracking-[-.04em] sm:text-base">Warung Sumatra<small className="mt-0.5 block text-[9px] font-medium tracking-wide text-[#506258]">Indonesian kitchen</small></span>
        </Link>
        <nav aria-label={t("nav.main")} className="hidden items-center gap-1 lg:flex">
          {[[ "/#historia", "nav.story"], ["/#specjalnosci", "nav.flavours"], ["/menu", "nav.menu"], ["/#kontakt", "nav.contact"]].map(([href, key]) => <Link key={href} href={href} aria-current={menu && href === "/menu" ? "page" : undefined} className={`rounded-full px-4 py-2.5 text-sm font-semibold transition-colors hover:bg-[#e9e9d9] ${menu && href === "/menu" ? "bg-[#19392d] text-white hover:bg-[#19392d]" : ""}`}>{t(key)}</Link>)}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <LanguageSwitcher />
          <Link href="/menu" className="hidden min-h-10 items-center rounded-full bg-[#19392d] px-4 text-xs font-bold text-white transition-colors hover:bg-[#a44730] lg:inline-flex">{t("nav.seeMenu")}</Link>
          <MobileNav solid />
        </div>
      </div>
    </header>
  );
}
