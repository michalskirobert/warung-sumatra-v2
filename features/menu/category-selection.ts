import { categories } from "./catalog";

export function categoryFromHash(hash: string): string {
  const id = hash.replace(/^#/, "");
  return categories.some((category) => category.id === id) ? id : "";
}

export function getSelectedCategory() {
  return categoryFromHash(window.location.hash);
}

export function getServerSelectedCategory() {
  return "";
}

export function subscribeToCategory(callback: () => void) {
  window.addEventListener("hashchange", callback);
  window.addEventListener("popstate", callback);
  return () => {
    window.removeEventListener("hashchange", callback);
    window.removeEventListener("popstate", callback);
  };
}

export function selectCategory(id: string) {
  const hash = id ? `#${id}` : "#menu-list";
  if (window.location.hash === hash) return;
  window.history.pushState(null, "", hash);
  window.dispatchEvent(new Event("hashchange"));
}
