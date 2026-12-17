import { getT } from "../../features/i18n/server";
import type { Metadata } from "next";
import Image from "next/image";
import { SiteFooter } from "../../components/layout/site-footer";
import { SiteHeader } from "../../components/layout/site-header";
import { MenuBrowser } from "../../components/menu/menu-browser";
import { QuickNav } from "../../components/navigation/quick-nav";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT();
  return { title: t("nav.menu"), description: t("menu.meta"), alternates: { canonical: "/menu" } };
}

export default async function MenuPage() {
  const { t } = await getT();
  return <><SiteHeader menu/><main id="main-content" className="bg-[#f9f5e9] pb-24"><div className="relative isolate overflow-hidden border-b border-[#09291c]/15 bg-[#09291c] px-5 pb-12 pt-16 text-[#f8f4eb] sm:px-8 sm:pb-16 sm:pt-20 lg:px-16 lg:pt-24"><Image src="/illustrations/sumatra-golden-valley.webp" fill preload sizes="100vw" alt="" className="-z-20 object-cover object-[60%_center]"/><div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#071e17]/90 via-[#09291c]/75 to-[#09291c]/55"/><Image src="/design/botanical/banana-leaves.svg" width={500} height={500} alt="" unoptimized className="pointer-events-none absolute -right-20 -top-24 -z-10 h-auto w-80 opacity-25 lg:w-[500px]"/><Image src="/design/botanical/minangkabau-tapestry.svg" width={500} height={200} alt="" unoptimized className="pointer-events-none absolute bottom-0 right-0 -z-10 h-auto w-72 opacity-30"/><div className="mx-auto max-w-[1440px]"><p className="mb-4 text-xs font-semibold tracking-[.2em] text-[#e5b76a]">{t("menu.eyebrow")}</p><h1 className="font-[family-name:var(--font-eb-garamond)] text-[clamp(3rem,5.6vw,6rem)] leading-[.9] tracking-tight">{t("menu.heading")}<br/><em className="font-normal text-[#e5b76a]">{t("menu.emphasis")}</em></h1><p className="mt-5 max-w-xl text-sm leading-7 text-white/85 sm:text-base">{t("menu.intro")}</p></div></div><div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12"><MenuBrowser/></div></main><SiteFooter/><QuickNav menu/></>;
}
