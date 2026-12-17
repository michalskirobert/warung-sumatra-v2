"use client";

import { useEffect, useRef } from "react";

export function RitualScene({ first, second, art }: { first: React.ReactNode; second: React.ReactNode; art: React.ReactNode }) {
  const scene = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = scene.current;
    if (!root || !("IntersectionObserver" in window)) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const viewport = window.matchMedia("(min-width: 1024px) and (min-height: 740px)");
    const firstStage = root.querySelector<HTMLElement>("[data-stage=first]");
    const secondStage = root.querySelector<HTMLElement>("[data-stage=second]");
    if (!firstStage || !secondStage) return;
    let visible = false;
    let frame = 0;
    const reset = () => { root.removeAttribute("data-enhanced"); root.removeAttribute("data-phase"); };
    const update = () => {
      frame = 0;
      if (preference.matches || !viewport.matches || !visible) return;
      const available = window.innerHeight - 160;
      if (Math.max(firstStage.scrollHeight, secondStage.scrollHeight) > available) { reset(); return; }
      root.dataset.enhanced = "true";
      const range = Math.max(1, root.offsetHeight - window.innerHeight);
      root.dataset.phase = -root.getBoundingClientRect().top / range > 0.52 ? "second" : "first";
    };
    const schedule = () => { if (visible && !preference.matches && viewport.matches && !frame) frame = requestAnimationFrame(update); };
    const change = () => { if (preference.matches || !viewport.matches) { cancelAnimationFrame(frame); frame = 0; reset(); } else schedule(); };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) schedule(); });
    observer.observe(root);
    preference.addEventListener("change", change); viewport.addEventListener("change", change);
    window.addEventListener("scroll", schedule, { passive: true }); window.addEventListener("resize", change);
    return () => { observer.disconnect(); preference.removeEventListener("change", change); viewport.removeEventListener("change", change); window.removeEventListener("scroll", schedule); window.removeEventListener("resize", change); cancelAnimationFrame(frame); reset(); };
  }, []);
  return <div ref={scene} className="group/ritual relative mx-auto min-h-[100svh] w-full max-w-[1440px] data-[enhanced=true]:min-h-[165svh]"><div className="grid min-h-[100svh] content-center items-center gap-10 py-24 md:grid-cols-[1.1fr_.9fr] group-data-[enhanced=true]/ritual:sticky group-data-[enhanced=true]/ritual:top-0 group-data-[enhanced=true]/ritual:h-[100svh] group-data-[enhanced=true]/ritual:py-12"><div><p className="mb-7 text-xs font-semibold tracking-[.2em] text-[#e5b76a]">03 / SEKRET TKWI W SZCZEGÓŁACH</p><div className="grid gap-8 group-data-[enhanced=true]/ritual:gap-0"><div data-stage="first" className="group-data-[enhanced=true]/ritual:col-start-1 group-data-[enhanced=true]/ritual:row-start-1 group-data-[enhanced=true]/ritual:transition-opacity group-data-[phase=second]/ritual:opacity-0 motion-reduce:transition-none">{first}</div><div data-stage="second" className="group-data-[enhanced=true]/ritual:col-start-1 group-data-[enhanced=true]/ritual:row-start-1 group-data-[enhanced=true]/ritual:transition-opacity group-data-[phase=first]/ritual:opacity-0 motion-reduce:transition-none">{second}</div></div><div className="mt-10 max-w-md"><div aria-hidden="true" className="h-px bg-[#e5b76a]/35"><div className="h-full w-full origin-left scale-x-[.33] bg-[#e5b76a] transition-transform duration-500 group-data-[phase=second]/ritual:scale-x-100 motion-reduce:transition-none"/></div><p className="pt-4 text-[10px] font-semibold tracking-[.2em] text-[#e5b76a]">PRZYPRAWY — RYTM — TRADYCJA</p></div></div>{art}</div></div>;
}
