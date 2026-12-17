import Link from "next/link";

export function SiteFooter() {
  return <footer className="bg-[#071e17] px-6 pb-24 pt-7 text-[#f8f4eb]/75 md:px-12 md:pb-7 print:hidden"><div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 text-xs"><span>© 2026 Warung Sumatra · Kuchnia indonezyjska</span><div className="flex gap-5"><Link href="/menu">Menu</Link><Link href="/#kontakt">Kontakt</Link></div></div></footer>;
}
