"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { allergens, categories, categoryDecorations, filterCatalog } from "../../features/menu/catalog";

export function MenuBrowser() {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(categories[0].id);
  const search = useRef<HTMLInputElement>(null);
  const groups = useMemo(() => filterCatalog(query), [query]);
  useEffect(() => {
    const shortcut = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (event.key === "/" && !event.ctrlKey && !event.metaKey && !event.altKey && !target?.closest("input, textarea, select, [contenteditable=true], dialog[open]")) { event.preventDefault(); search.current?.focus(); }
      if (event.key === "Escape" && document.activeElement === search.current) setQuery("");
    };
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, []);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const sections = groups.map((group) => document.getElementById(group.id)).filter((element): element is HTMLElement => Boolean(element));
      const threshold = 168;
      const current = sections.filter((section) => section.getBoundingClientRect().top <= threshold).at(-1) ?? sections[0];
      if (current) setActive(current.id);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    schedule(); window.addEventListener("scroll", schedule, { passive: true }); window.addEventListener("resize", schedule);
    return () => { window.removeEventListener("scroll", schedule); window.removeEventListener("resize", schedule); cancelAnimationFrame(frame); };
  }, [groups]);
  const chooseCategory = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (query) flushSync(() => setQuery(""));
    setActive(id);
  };
  return <>
    <div className="sticky top-0 z-30 -mx-5 border-y border-[#09291c]/10 bg-[#f9f5e9] px-5 py-3 sm:-mx-8 sm:px-8 lg:mx-0 lg:px-0">
      <label htmlFor="menu-search" className="sr-only">Szukaj w menu</label>
      <div className="flex min-w-0 items-center gap-2 sm:gap-3">
        <div className="flex min-w-0 flex-1 items-center gap-3 rounded-full border border-[#09291c]/25 bg-white px-4 lg:max-w-2xl">
          <Image src="/design/icons/search.svg" width={20} height={20} alt="" unoptimized className="shrink-0 brightness-0"/>
          <input ref={search} id="menu-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Szukaj dania, składnika, sosu…" className="h-11 min-w-0 flex-1 bg-transparent text-sm outline-none"/>
          <kbd className="hidden text-xs text-[#48544c] sm:block">/</kbd>
        </div>
        <button type="button" onClick={() => {setQuery(""); search.current?.focus();}} className="min-h-11 shrink-0 rounded-full border border-[#09291c]/20 px-3 text-xs font-semibold hover:bg-[#09291c]/10">Wyczyść</button>
        <Link href="/menu/druk" aria-label="Wersja do druku" className="ml-auto flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-2 rounded-full bg-[#09291c] px-3 text-xs font-semibold text-white sm:px-5"><Image src="/design/icons/print.svg" width={20} height={20} alt="" unoptimized className="brightness-0 invert"/><span className="hidden sm:inline">Wersja do druku</span></Link>
      </div>
      <nav aria-label="Kategorie menu" className="mt-3 flex min-w-0 gap-2 overflow-x-auto pb-1">
        {categories.map((category) => <a key={category.id} href={`#${category.id}`} aria-current={active === category.id ? "location" : undefined} onClick={(event) => chooseCategory(event, category.id)} className={`shrink-0 rounded-full px-4 py-2.5 text-xs font-semibold ${active === category.id ? "bg-[#09291c] text-white" : "border border-[#09291c]/15 text-[#09291c] hover:bg-[#09291c]/10"}`}>{category.title}</a>)}
      </nav>
    </div>
    <div className="grid min-w-0 items-start gap-8 pt-5 lg:grid-cols-[210px_minmax(0,1fr)] xl:gap-12">
      <aside className="hidden lg:sticky lg:top-40 lg:block">
        <p className="mb-4 text-[10px] font-semibold tracking-[.2em] text-[#a75238]">ODKRYJ MENU</p>
        <nav aria-label="Indeks kategorii" className="flex flex-col border-t border-[#09291c]/15">
          {categories.map((category,index) => <a key={category.id} href={`#${category.id}`} aria-current={active === category.id ? "location" : undefined} onClick={(event) => chooseCategory(event, category.id)} className={`flex items-center gap-3 border-b border-[#09291c]/15 px-1 py-4 text-sm font-medium hover:text-[#a75238] ${active === category.id ? "font-semibold text-[#a75238]" : "text-[#48544c]"}`}><span className="text-[10px] opacity-70">0{index+1}</span><span className="flex-1">{category.title}</span><span aria-hidden="true">↗</span></a>)}
        </nav>
      </aside>
      <div className="min-w-0">
<p aria-live="polite" className="sr-only">{groups.length ? `Wyniki w ${groups.length} kategoriach.` : "Brak wyników."}</p>{!groups.length ? <div className="my-8 rounded-md border border-[#09291c]/15 bg-white/70 p-8 text-center"><h2 className="font-[family-name:var(--font-eb-garamond)] text-4xl">Nie znaleziono dań</h2><p className="mt-3 text-sm text-[#48544c]">Spróbuj innej nazwy lub składnika.</p><button onClick={() => {setQuery(""); search.current?.focus();}} className="mt-5 rounded-full bg-[#09291c] px-5 py-3 text-sm text-white">Pokaż pełne menu</button></div> : <div className="space-y-8">{groups.map((category,index) => <section key={category.id} id={category.id} className="relative isolate scroll-mt-40 overflow-hidden rounded-md border border-[#09291c]/15 bg-[#fffcf4] p-5 sm:p-8"><Image src={`/design/botanical/${categoryDecorations[category.id]}.svg`} width={250} height={250} alt="" unoptimized aria-hidden="true" className="pointer-events-none absolute -right-10 -top-10 -z-10 h-auto w-40 opacity-10 sm:w-56"/><header className="mb-4 border-b border-[#09291c]/15 pb-5"><p className="mb-2 text-[10px] font-semibold tracking-[.2em] text-[#a75238]">0{categories.findIndex((entry) => entry.id === category.id)+1} / {category.subtitle ?? "MENU"}</p><h2 className="font-[family-name:var(--font-eb-garamond)] text-5xl leading-none sm:text-6xl">{category.title}</h2>{category.lead && <p className="mt-3 max-w-lg text-sm leading-6 text-[#48544c]">{category.lead}</p>}</header><ul className="grid gap-x-8 sm:grid-cols-2">{category.items.map((item,itemIndex) => <li key={`${index}-${itemIndex}`} className="flex items-start justify-between gap-3 border-b border-[#09291c]/12 py-4"><div className="min-w-0"><p className="font-semibold leading-6">{item[0]}</p>{item[2] && <p className="mt-1 text-sm leading-6 text-[#48544c]">{item[2]}</p>}</div>{item[1] && <span className="shrink-0 font-semibold tabular-nums text-[#a75238]">{item[1]}</span>}</li>)}</ul>{!!category.displayedExtras.length && <div className="mt-6 rounded-sm bg-[#e8ebdf] p-4 sm:p-5"><h3 className="mb-3 font-[family-name:var(--font-eb-garamond)] text-2xl font-semibold">{category.extrasTitle ?? "Dodatki do wyboru"}</h3><ul className="grid gap-x-8 sm:grid-cols-2">{category.displayedExtras.map(([name,price]) => <li key={name} className="flex justify-between gap-3 border-b border-[#09291c]/10 py-2 text-sm"><span>{name}</span>{price && <span className="shrink-0 font-semibold text-[#a75238]">{price}</span>}</li>)}</ul></div>}</section>)}</div>}<section className="mt-9 border-t border-[#09291c]/25 pt-8"><h2 className="font-[family-name:var(--font-eb-garamond)] text-4xl">Alergeny i oznaczenia</h2><p className="mt-3 text-sm leading-6 text-[#48544c]">Numery w nawiasach przy daniach odnoszą się do poniższej listy.</p><ul className="mt-5 grid gap-x-8 gap-y-2 text-sm sm:grid-cols-2">{allergens.map((allergen) => <li key={allergen}>{allergen}</li>)}</ul><p className="mt-5 text-sm leading-6 text-[#48544c]">Oznaczenia sosu Kacang wymagają potwierdzenia. W przypadku alergii potwierdź skład z obsługą przed zamówieniem.</p></section><Link href="/menu/druk" className="mt-8 inline-flex rounded-full bg-[#09291c] px-5 py-3 text-sm font-semibold text-white">Wersja do druku ↗</Link>
      </div>
    </div>
  </>;
}
