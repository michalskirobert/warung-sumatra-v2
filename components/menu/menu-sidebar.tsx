"use client";

import { useT } from "next-i18next/client";

import type { MouseEvent } from "react";
import { categories } from "../../features/menu/catalog";

export function MenuSidebar({ active, chooseCategory }: { active: string; chooseCategory: (event: MouseEvent<HTMLAnchorElement>, id: string) => void }) {
  const { t } = useT();
  return (<aside className="hidden lg:sticky lg:top-56 lg:block">
        <p className="mb-4 text-[10px] font-semibold tracking-[.2em] text-[#a75238]">{t("menu.explore")}</p>
        <nav aria-label={t("menu.index")} className="flex flex-col border-t border-[#09291c]/15">
          {categories.map((category,index) => <a key={category.id} href={`#${category.id}`} aria-current={active === category.id ? "location" : undefined} onClick={(event) => chooseCategory(event, category.id)} className={`flex items-center gap-3 border-b border-[#09291c]/15 px-1 py-4 text-sm font-medium hover:text-[#a75238] ${active === category.id ? "font-semibold text-[#a75238]" : "text-[#48544c]"}`}><span className="text-[10px] opacity-70">0{index+1}</span><span className="flex-1">{t(`catalog.${category.id}.title`)}</span><span aria-hidden="true">↗</span></a>)}
        </nav>
      </aside>);
}
