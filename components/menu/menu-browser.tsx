"use client";

import { useT } from "next-i18next/client";
import Link from "next/link";
import { useMenuBrowser } from "../../features/menu/use-menu-browser";
import { MenuToolbar } from "./menu-toolbar";
import { MenuCategory } from "./menu-category";
import { MenuAllergens } from "./menu-allergens";
import { MenuEmptyState } from "./menu-empty-state";

export function MenuBrowser() {
  const { t } = useT();
  const { query, setQuery, active, search, groups, chooseCategory, clearSearch } = useMenuBrowser();
  return (
    <>
      <MenuToolbar query={query} setQuery={setQuery} active={active} search={search} chooseCategory={chooseCategory} clearSearch={clearSearch} />
      <div id="menu-list" className="min-w-0 scroll-mt-36 pt-7 sm:pt-9">
        <p aria-live="polite" className="sr-only">{groups.length ? t("menu.results", { count: groups.length }) : t("menu.noResults")}</p>
        {groups.length ? <div key={active || "all"} className="space-y-5">{groups.map((category) => <MenuCategory key={category.id} category={category} />)}</div> : <MenuEmptyState onClear={clearSearch} />}
        <MenuAllergens />
        <Link href="/menu/druk" className="mt-6 inline-flex min-h-12 items-center rounded-full bg-[#19392d] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#a44730]">{t("menu.printCta")}</Link>
      </div>
    </>
  );
}
