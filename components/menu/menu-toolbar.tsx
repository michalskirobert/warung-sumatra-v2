"use client";

import { useT } from "next-i18next/client";

import Image from "next/image";
import Link from "next/link";
import type { MouseEvent, RefObject } from "react";
import { categories } from "../../features/menu/catalog";

type Props = {
  query: string;
  setQuery: (value: string) => void;
  active: string;
  search: RefObject<HTMLInputElement | null>;
  chooseCategory: (event: MouseEvent<HTMLAnchorElement>, id: string) => void;
  clearSearch: () => void;
};

export function MenuToolbar({ query, setQuery, active, search, chooseCategory, clearSearch }: Props) {
  const { t } = useT();
  return (<div className="sticky top-16 z-30 -mx-5 border-y border-[#09291c]/10 bg-[#f9f5e9] px-5 py-3 sm:-mx-8 sm:px-8 lg:mx-0 lg:px-0">
      <label htmlFor="menu-search" className="sr-only">{t("menu.search")}</label>
      <div className="flex min-w-0 items-center gap-2 sm:gap-3">
        <div className="flex min-w-0 flex-1 items-center gap-3 rounded-full border border-[#09291c]/25 bg-white px-4 lg:max-w-2xl">
          <Image src="/design/icons/search.svg" width={20} height={20} alt="" unoptimized className="shrink-0 brightness-0"/>
          <input ref={search} id="menu-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t("menu.searchPlaceholder")} className="h-11 min-w-0 flex-1 bg-transparent text-sm outline-none"/>
          <kbd className="hidden text-xs text-[#48544c] sm:block">/</kbd>
        </div>
        <button type="button" onClick={clearSearch} className="min-h-11 shrink-0 rounded-full border border-[#09291c]/20 px-3 text-xs font-semibold hover:bg-[#09291c]/10">{t("menu.clear")}</button>
        <Link href="/menu/druk" aria-label={t("menu.print")} className="ml-auto flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-2 rounded-full bg-[#09291c] px-3 text-xs font-semibold text-white sm:px-5"><Image src="/design/icons/print.svg" width={20} height={20} alt="" unoptimized className="brightness-0 invert"/><span className="hidden sm:inline">{t("menu.print")}</span></Link>
      </div>
      <nav aria-label={t("menu.categories")} className="mt-3 flex min-w-0 gap-2 overflow-x-auto pb-1">
        {categories.map((category) => <a key={category.id} href={`#${category.id}`} aria-current={active === category.id ? "location" : undefined} onClick={(event) => chooseCategory(event, category.id)} className={`shrink-0 rounded-full px-4 py-2.5 text-xs font-semibold ${active === category.id ? "bg-[#09291c] text-white" : "border border-[#09291c]/15 text-[#09291c] hover:bg-[#09291c]/10"}`}>{t(`catalog.${category.id}.title`)}</a>)}
      </nav>
    </div>);
}
