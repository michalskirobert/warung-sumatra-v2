"use client";

import { useT } from "next-i18next/client";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import type { MouseEvent } from "react";
import { filterCatalog } from "./catalog";
import { localizeCatalog } from "./localized-catalog";
import { getSelectedCategory, getServerSelectedCategory, selectCategory, subscribeToCategory } from "./category-selection";

export function useMenuBrowser() {
  const { t } = useT();
  const [query, setQuery] = useState("");
  const selected = useSyncExternalStore(subscribeToCategory, getSelectedCategory, getServerSelectedCategory);
  const search = useRef<HTMLInputElement>(null);
  const catalog = useMemo(() => localizeCatalog(t), [t]);
  const searching = query.trim().length > 0;
  const active = searching ? "" : selected;
  const groups = useMemo(() => {
    const matches = filterCatalog(query, catalog);
    return active ? matches.filter((category) => category.id === active) : matches;
  }, [active, catalog, query]);

  useEffect(() => {
    const shortcut = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (event.key === "/" && !event.ctrlKey && !event.metaKey && !event.altKey && !target?.closest("input, textarea, select, [contenteditable=true], dialog[open]")) {
        event.preventDefault();
        search.current?.focus();
      }
      if (event.key === "Escape" && document.activeElement === search.current) setQuery("");
    };
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, []);

  useEffect(() => {
    if (!selected && window.location.hash !== "#menu-list") return;
    document.getElementById("menu-list")?.scrollIntoView({ block: "start", behavior: "instant" });
  }, [selected]);

  function chooseCategory(event: MouseEvent<HTMLAnchorElement>, id: string) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    setQuery("");
    selectCategory(id);
    document.getElementById("menu-list")?.scrollIntoView({ block: "start", behavior: "instant" });
  }

  function clearSearch() {
    setQuery("");
    search.current?.focus();
  }

  return { query, setQuery, active, search, groups, chooseCategory, clearSearch };
}
