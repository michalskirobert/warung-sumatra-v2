"use client";

import { useT } from "next-i18next/client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { MouseEvent } from "react";
import { flushSync } from "react-dom";
import { categories, filterCatalog } from "./catalog";
import { localizeCatalog } from "./localized-catalog";

export function useMenuBrowser() {
  const { t } = useT();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(categories[0].id);
  const search = useRef<HTMLInputElement>(null);
  const catalog = useMemo(() => localizeCatalog(t), [t]);
  const groups = useMemo(() => filterCatalog(query, catalog), [query, catalog]);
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
      const threshold = 240;
      const current = sections.filter((section) => section.getBoundingClientRect().top <= threshold).at(-1) ?? sections[0];
      if (current) setActive(current.id);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    schedule(); window.addEventListener("scroll", schedule, { passive: true }); window.addEventListener("resize", schedule);
    return () => { window.removeEventListener("scroll", schedule); window.removeEventListener("resize", schedule); cancelAnimationFrame(frame); };
  }, [groups]);
  const chooseCategory = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (query) flushSync(() => setQuery(""));
    setActive(id);
  };

  function clearSearch() {
    setQuery("");
    search.current?.focus();
  }

  return { query, setQuery, active, search, groups, chooseCategory, clearSearch };
}
