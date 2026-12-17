"use client";

import { useEffect, useRef } from "react";
import { observeReveal } from "./reveal-observer";

export function useReveal(delay = 0) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || !("IntersectionObserver" in window) || !element.animate) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (preference.matches) return;
    let animation: Animation | undefined;
    const stop = observeReveal(element, () => {
      if (preference.matches) return;
      animation = element.animate(
        [{ opacity: 0, transform: "translate3d(0, 24px, 0)" }, { opacity: 1, transform: "translate3d(0, 0, 0)" }],
        { duration: 720, delay, easing: "cubic-bezier(.22, 1, .36, 1)", fill: "backwards" },
      );
    });
    const onPreference = () => {
      if (preference.matches) {
        stop();
        animation?.cancel();
      }
    };
    preference.addEventListener("change", onPreference);
    return () => {
      stop();
      animation?.cancel();
      preference.removeEventListener("change", onPreference);
    };
  }, [delay]);

  return ref;
}
