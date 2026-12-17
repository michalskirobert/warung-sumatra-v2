import { getT } from "../../features/i18n/server";
import Link from "next/link";

export async function SiteFooter() {
  const { t } = await getT();
  return <footer className="bg-[#142b23] px-6 pb-24 pt-7 text-[#f8f4eb]/75 md:px-12 md:pb-7 print:hidden"><div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 text-xs"><span>{t("footer.copyright")}</span><div className="flex gap-5"><Link href="/menu">{t("nav.menu")}</Link><Link href="/#kontakt">{t("nav.contact")}</Link></div></div></footer>;
}
