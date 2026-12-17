"use client";

import Image from "next/image";
import { useT } from "next-i18next/client";
import type { MouseEvent } from "react";
import { categories, categoryDecorations } from "../../features/menu/catalog";

export function MenuCategoryNav({ active, chooseCategory }: { active: string; chooseCategory: (event: MouseEvent<HTMLAnchorElement>, id: string) => void }) {
  const { t } = useT();
  const choices = [{ id: "", title: t("menu.allCategories") }, ...categories.map(({ id }) => ({ id, title: t(`catalog.${id}.title`) }))];
  return (
    <nav aria-label={t("menu.categories")} className="flex gap-2 overflow-x-auto pb-2 [scrollbar-width:thin] lg:grid lg:grid-cols-8">
      {choices.map(({ id, title }) => {
        const chosen = active === id;
        return (
          <a key={id} href={id ? `#${id}` : "#menu-list"} aria-current={chosen ? "location" : undefined} onClick={(event) => chooseCategory(event, id)}
            className={`group flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl border px-3 text-center text-xs font-semibold transition-colors lg:flex-col lg:gap-1 lg:px-2 lg:py-2 ${chosen ? "border-[#19392d] bg-[#19392d] text-white" : "border-[#19392d]/10 bg-white/80 text-[#19392d] hover:bg-[#e9e9d9]"}`}>
            {id ? <Image src={`/design/botanical/${categoryDecorations[id]}.svg`} alt="" width={28} height={28} unoptimized className="h-auto w-7 motion-safe:transition-transform motion-safe:group-hover:scale-110" /> : <span aria-hidden="true" className="grid size-7 place-items-center text-xl">▦</span>}
            <span>{title}</span>
          </a>
        );
      })}
    </nav>
  );
}
