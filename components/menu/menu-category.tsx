"use client";

import { useT } from "next-i18next/client";

import Image from "next/image";
import { categories, categoryDecorations, filterCatalog } from "../../features/menu/catalog";

type Category = ReturnType<typeof filterCatalog>[number];

export function MenuCategory({ category }: { category: Category }) {
  const { t } = useT();
  return (<section id={category.id} className="relative isolate scroll-mt-44 overflow-hidden border-b border-[#09291c]/15 px-1 pb-8 pt-5 sm:px-3 sm:pb-10"><Image src={`/design/botanical/${categoryDecorations[category.id]}.svg`} width={250} height={250} alt="" unoptimized aria-hidden="true" className="pointer-events-none absolute -right-10 -top-10 -z-10 h-auto w-40 opacity-10 sm:w-56"/><header className="mb-4 border-b border-[#09291c]/15 pb-5"><p className="mb-2 text-[10px] font-semibold tracking-[.2em] text-[#a75238]">0{categories.findIndex((entry) => entry.id === category.id)+1} / {category.subtitle ?? "MENU"}</p><h2 className="font-[family-name:var(--font-eb-garamond)] text-4xl leading-none sm:text-5xl">{category.title}</h2>{category.lead && <p className="mt-3 max-w-lg text-sm leading-6 text-[#48544c]">{category.lead}</p>}</header><ul className="grid gap-x-8 sm:grid-cols-2">{category.items.map((item,itemIndex) => <li key={`${category.id}-${itemIndex}`} className="flex items-start justify-between gap-3 border-b border-[#09291c]/12 py-3"><div className="min-w-0"><p className="font-semibold leading-6">{item[0]}</p>{item[2] && <p className="mt-1 text-sm leading-6 text-[#48544c]">{item[2]}</p>}</div>{item[1] && <span className="shrink-0 font-semibold tabular-nums text-[#a75238]">{item[1]}</span>}</li>)}</ul>{!!category.displayedExtras.length && <div className="mt-6 rounded-sm bg-[#e8ebdf] p-4 sm:p-5"><h3 className="mb-3 font-[family-name:var(--font-eb-garamond)] text-2xl font-semibold">{category.extrasTitle ?? t("menu.extras")}</h3><ul className="grid gap-x-8 sm:grid-cols-2">{category.displayedExtras.map(([name,price]) => <li key={name} className="flex justify-between gap-3 border-b border-[#09291c]/10 py-2 text-sm"><span>{name}</span>{price && <span className="shrink-0 font-semibold text-[#a75238]">{price}</span>}</li>)}</ul></div>}</section>);
}
