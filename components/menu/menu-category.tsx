"use client";

import Image from "next/image";
import { useT } from "next-i18next/client";
import { categoryDecorations, filterCatalog } from "../../features/menu/catalog";
import { Reveal } from "../motion/reveal";
import { MenuItemCard } from "./menu-item-card";
import { MenuExtras } from "./menu-extras";

type Category = ReturnType<typeof filterCatalog>[number];

export function MenuCategory({ category }: { category: Category }) {
  const { t } = useT();
  return (
    <section id={category.id} className="scroll-mt-36 pb-8">
      <Reveal className="mb-4 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="mb-1 flex flex-wrap items-center gap-2"><p className="text-xs font-semibold text-[#a44730]">{category.subtitle ?? "MENU"}</p><span className="rounded-full bg-[#e9e9d9] px-2.5 py-1 text-[10px] font-semibold text-[#19392d]">{t("menu.itemsCount", { count: category.items.length })}</span></div>
          <h2 className="font-[family-name:var(--font-jakarta)] text-[clamp(1.7rem,3vw,2.7rem)] font-bold leading-tight tracking-[-.045em]">{category.title}</h2>
          {category.lead && <p className="mt-2 max-w-xl text-sm leading-6 text-[#506258]">{category.lead}</p>}
        </div>
        <Image src={`/design/botanical/${categoryDecorations[category.id]}.svg`} width={92} height={92} alt="" unoptimized className="h-auto w-16 shrink-0 opacity-85 sm:w-24" />
      </Reveal>
      <Reveal delay={90}>
        <ul className="grid gap-2.5 md:grid-cols-2">{category.items.map((item, index) => <MenuItemCard key={`${category.id}-${index}`} item={item} />)}</ul>
        {!!category.displayedExtras.length && <MenuExtras title={category.extrasTitle ?? t("menu.extras")} items={category.displayedExtras} />}
      </Reveal>
    </section>
  );
}
