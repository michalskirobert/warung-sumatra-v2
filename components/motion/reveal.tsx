"use client";

import type { ReactNode } from "react";
import { useReveal } from "../../features/motion/use-reveal";

export function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useReveal(delay);
  return <div ref={ref} className={className}>{children}</div>;
}
