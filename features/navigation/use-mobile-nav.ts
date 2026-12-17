"use client";

import { useEffect, useRef, useState } from "react";

export function useMobileNav() {
  const [expanded, setExpanded] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const previousOverflow = useRef("");
  const open = () => { const element = dialog.current; if (!element || element.open) return; previousOverflow.current = document.body.style.overflow; element.showModal(); setExpanded(true); document.body.style.overflow = "hidden"; };
  const close = () => { dialog.current?.close(); };
  const restore = () => { setExpanded(false); document.body.style.overflow = previousOverflow.current; if (trigger.current?.getClientRects().length) trigger.current.focus({ preventScroll: true }); };
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const resize = () => { if (mq.matches && dialog.current?.open) dialog.current.close(); };
    mq.addEventListener("change", resize);
    const element = dialog.current;
    return () => { mq.removeEventListener("change", resize); if (element?.open) { element.close(); document.body.style.overflow = previousOverflow.current; } };
  }, []);

  return { expanded, dialog, trigger, open, close, restore };
}
