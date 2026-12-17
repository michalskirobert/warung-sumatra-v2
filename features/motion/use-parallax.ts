"use client";

import { useEffect, useRef } from "react";
import { registerParallax } from "./parallax-controller";

export function useParallax(strength: number) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (ref.current) return registerParallax(ref.current, strength);
  }, [strength]);
  return ref;
}
