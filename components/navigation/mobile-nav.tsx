"use client";

import { useT } from "next-i18next/client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import source from "../../features/menu/data/menu.json";

const links = [["nav.start", "/#start"], ["nav.ourStory", "/#historia"], ["nav.specialities", "/#specjalnosci"], ["nav.fullMenu", "/menu"], ["nav.contact", "/#kontakt"]];

export function MobileNav({ solid = false }: { solid?: boolean }) {
  const { t } = useT();
  const [expanded, setExpanded] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const previousOverflow = useRef("");
  const open = () => { const element = dialog.current; if (!element || element.open) return; previousOverflow.current = document.body.style.overflow; element.showModal(); setExpanded(true); document.body.style.overflow = "hidden"; };
  const close = () => { dialog.current?.close(); };
  const restore = () => { setExpanded(false); document.body.style.overflow = previousOverflow.current; if (trigger.current?.getClientRects().length) trigger.current.focus({ preventScroll: true }); };
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const resize = () => { if (mq.matches && dialog.current?.open) dialog.current.close(); };
    mq.addEventListener("change", resize);
    const element = dialog.current;
    return () => { mq.removeEventListener("change", resize); if (element?.open) { element.close(); document.body.style.overflow = previousOverflow.current; } };
  }, []);
  return <><button ref={trigger} type="button" aria-haspopup="dialog" aria-expanded={expanded} aria-controls="mobile-navigation" aria-label={t("nav.open")} onClick={open} className={`grid min-h-11 min-w-11 place-items-center rounded-full border md:hidden ${solid ? "border-[#09291c]/30" : "border-white/45"}`}><span aria-hidden="true" className="flex flex-col gap-1.5"><span className="h-px w-5 bg-current"/><span className="h-px w-5 bg-current"/></span></button><dialog ref={dialog} onClose={restore} id="mobile-navigation" aria-label={t("nav.dialog")} className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto bg-[#071e17] p-0 text-[#f8f4eb] backdrop:bg-[#071e17] md:hidden"><div className="flex min-h-full flex-col px-6 pb-10 pt-6"><div className="flex items-center justify-between gap-4 border-b border-white/20 pb-5"><span className="text-xs font-semibold tracking-[.16em]">{t("nav.discover")}</span><button type="button" aria-label={t("nav.close")} onClick={close} className="grid min-h-11 min-w-11 place-items-center rounded-full border border-white/30 text-2xl">×</button></div><nav aria-label={t("nav.mobile")} className="my-auto flex flex-col gap-4 py-8">{links.map(([label,href],index) => <Link key={href} onClick={close} href={href} className="flex items-baseline gap-4 border-b border-white/15 pb-3 font-[family-name:var(--font-eb-garamond)] text-[clamp(2rem,7vw,3.8rem)] leading-tight"><span className="font-[family-name:var(--font-inter)] text-xs text-[#e5b76a]">0{index+1}</span>{t(label)}</Link>)}</nav><a href={`tel:${source.phoneHref}`} className="border-t border-white/20 pt-5 text-sm">{source.phone}</a></div></dialog></>;
}
