"use client";

import type { ReactNode } from "react";
import { useParallax } from "../../features/motion/use-parallax";

export function Parallax({ children, className, strength = 0.1 }: { children: ReactNode; className: string; strength?: number }) {
  const ref = useParallax(strength);
  return <div ref={ref} className={className}>{children}</div>;
}
