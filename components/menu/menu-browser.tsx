"use client";

import Link from "next/link";
import { useMenuBrowser } from "../../features/menu/use-menu-browser";
import { MenuToolbar } from "./menu-toolbar";
import { MenuSidebar } from "./menu-sidebar";
import { MenuCategory } from "./menu-category";
import { MenuAllergens } from "./menu-allergens";
import { MenuEmptyState } from "./menu-empty-state";

export function MenuBrowser() {
  const { query, setQuery, active, search, groups, chooseCategory, clearSearch } = useMenuBrowser();
  return (
    <>
      <MenuToolbar query={query} setQuery={setQuery} active={active} search={search} chooseCategory={chooseCategory} clearSearch={clearSearch} />
      <div className="grid min-w-0 items-start gap-8 pt-5 lg:grid-cols-[210px_minmax(0,1fr)] xl:gap-12">
        <MenuSidebar active={active} chooseCategory={chooseCategory} />
        <div className="min-w-0">
          <p aria-live="polite" className="sr-only">{groups.length ? `Wyniki w ${groups.length} kategoriach.` : "Brak wyników."}</p>
          {groups.length ? <div className="space-y-5">{groups.map((category) => <MenuCategory key={category.id} category={category} />)}</div> : <MenuEmptyState onClear={clearSearch} />}
          <MenuAllergens />
          <Link href="/menu/druk" className="mt-8 inline-flex rounded-full bg-[#09291c] px-5 py-3 text-sm font-semibold text-white">Wersja do druku ↗</Link>
        </div>
      </div>
    </>
  );
}
