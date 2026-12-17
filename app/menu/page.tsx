import type { Metadata } from "next";
import { getT } from "../../features/i18n/server";
import { SiteFooter } from "../../components/layout/site-footer";
import { SiteHeader } from "../../components/layout/site-header";
import { MenuBrowser } from "../../components/menu/menu-browser";
import { MenuHero } from "../../components/menu/menu-hero";
import { QuickNav } from "../../components/navigation/quick-nav";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT();
  return { title: t("nav.menu"), description: t("menu.meta"), alternates: { canonical: "/menu" } };
}

export default function MenuPage() {
  return (
    <>
      <SiteHeader menu />
      <main id="main-content" className="bg-[#f7f5ef] pb-24">
        <MenuHero />
        <div className="mx-auto max-w-[1180px] px-4 sm:px-8"><MenuBrowser /></div>
      </main>
      <SiteFooter />
      <QuickNav menu />
    </>
  );
}
