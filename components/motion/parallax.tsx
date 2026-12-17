"use client";

import { useEffect, useRef } from "react";

export function Parallax({ children, className, strength = 0.1 }: { children: React.ReactNode; className: string; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const parent = node.parentElement;
    if (!parent || !("IntersectionObserver" in window)) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let frame = 0;
    const render = () => {
      frame = 0;
      if (!visible || preference.matches) return;
      const rect = parent.getBoundingClientRect();
      const limit = rect.height * 0.065;
      const distance = Math.max(-limit, Math.min(limit, (window.innerHeight / 2 - rect.top - rect.height / 2) * strength));
      node.style.transform = `translate3d(0, ${distance}px, 0)`;
    };
    const schedule = () => { if (visible && !preference.matches && !frame) frame = requestAnimationFrame(render); };
    const updatePreference = () => { if (preference.matches) { cancelAnimationFrame(frame); frame = 0; node.style.transform = ""; } else schedule(); };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) schedule(); });
    observer.observe(parent);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    preference.addEventListener("change", updatePreference);
    return () => { observer.disconnect(); window.removeEventListener("scroll", schedule); window.removeEventListener("resize", schedule); preference.removeEventListener("change", updatePreference); cancelAnimationFrame(frame); node.style.transform = ""; };
  }, [strength]);
  return <div ref={ref} className={className}>{children}</div>;
}
