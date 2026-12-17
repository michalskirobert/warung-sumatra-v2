"use client";

import { useEffect, useRef } from "react";

export function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element || !("IntersectionObserver" in window)) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let animation: Animation | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      if (!preference.matches && typeof element.animate === "function") animation = element.animate([{ transform: "translateY(12px)" }, { transform: "translateY(0)" }], { duration: 450, easing: "ease-out" });
      observer.disconnect();
    }, { threshold: 0.1 });
    const reset = () => { if (preference.matches) { animation?.cancel(); observer.disconnect(); } };
    if (!preference.matches) observer.observe(element);
    preference.addEventListener("change", reset);
    return () => { observer.disconnect(); animation?.cancel(); preference.removeEventListener("change", reset); };
  }, []);
  return <div ref={ref} className={className}>{children}</div>;
}
