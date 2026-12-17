"use client";

import { useT } from "next-i18next/client";
import Image from "next/image";
import Link from "next/link";
import type { MouseEvent, RefObject } from "react";
import { MenuCategoryNav } from "./menu-category-nav";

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
  return (
    <div className="sticky top-16 z-30 -mx-4 border-b border-[#19392d]/10 bg-[#f7f5ef] px-4 pb-2 pt-3 sm:-mx-8 sm:px-8">
      <div className="mb-3 flex items-center gap-2">
        <label htmlFor="menu-search" className="sr-only">{t("menu.search")}</label>
        <div className="flex min-w-0 flex-1 items-center gap-3 rounded-xl border border-[#19392d]/15 bg-white px-3 focus-within:ring-2 focus-within:ring-[#19392d]/40 sm:px-4">
          <Image src="/design/icons/search.svg" width={20} height={20} alt="" unoptimized className="shrink-0 brightness-0" />
          <input ref={search} id="menu-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t("menu.searchPlaceholder")} className="h-12 min-w-0 flex-1 bg-transparent text-sm outline-none" />
          {query && <button type="button" aria-label={t("menu.clear")} onClick={clearSearch} className="grid size-9 shrink-0 place-items-center rounded-full text-xl hover:bg-[#e9e9d9]">×</button>}
          {!query && <kbd className="hidden text-xs text-[#506258] sm:block">/</kbd>}
        </div>
        <Link href="/menu/druk" aria-label={t("menu.print")} className="flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl border border-[#19392d]/15 bg-white px-4 text-xs font-semibold text-[#19392d] transition-colors hover:bg-[#e9e9d9]"><Image src="/design/icons/print.svg" width={19} height={19} alt="" unoptimized className="brightness-0"/><span className="hidden sm:inline">{t("menu.print")}</span></Link>
      </div>
      <MenuCategoryNav active={active} chooseCategory={chooseCategory} />
    </div>
  );
}
