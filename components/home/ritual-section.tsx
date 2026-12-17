import { getT } from "../../features/i18n/server";
import Image from "next/image";
import { Decoration } from "./decoration";
import { Parallax } from "../motion/parallax";
import { RitualScene } from "./ritual-scene";

const heading = "font-[family-name:var(--font-eb-garamond)] text-[clamp(2.8rem,5.2vw,5.8rem)] leading-[.9] tracking-tight";

export async function RitualSection() {
  const { t } = await getT();
  return <section id="rytual" className="relative isolate min-h-[100svh] overflow-clip bg-[#071e17] px-6 text-[#f8f4eb] sm:px-10 lg:px-16"><Parallax className="absolute -inset-y-[8%] inset-x-0 -z-20"><Image src="/illustrations/sumatra-golden-valley.webp" alt="" fill sizes="100vw" className="object-cover"/></Parallax><div className="absolute inset-0 -z-10 bg-[#071e17]/85"/><Decoration name="pepper-vine" className="-left-10 top-4 -z-10 w-48 opacity-45"/><Decoration name="red-chilies" className="-right-6 bottom-4 w-32 opacity-85"/><RitualScene first={<><p className="mb-3 text-sm text-white/80">{t("ritual.firstLead")}</p><h2 className={heading}>Rempah.<br/><em className="font-normal text-[#e5b76a]">{t("ritual.firstHeading")}</em></h2><p className="mt-7 max-w-md leading-7 text-white/80">{t("ritual.firstBody")}</p></>} second={<><p className="mb-3 text-sm text-white/80">{t("ritual.secondLead")}</p><h3 className={heading}>{t("ritual.fire")}<br/><em className="font-normal text-[#e5b76a]">{t("ritual.secondHeading")}</em></h3><p className="mt-7 max-w-md leading-7 text-white/80">{t("ritual.secondBody")}</p></>} art={<div aria-hidden="true" className="relative mx-auto grid aspect-square w-full max-w-lg place-items-center"><div className="absolute inset-[6%] rounded-full border border-[#e5b76a]/25"/><div className="absolute inset-[14%] rounded-full border border-[#e5b76a]/25"/><div className="absolute inset-[22%] rounded-full border border-[#e5b76a]/25"/><Decoration name="star-anise" className="top-0 left-8 w-20 opacity-90"/><Image src="/design/botanical/lemongrass-bundle.svg" alt="" width={500} height={500} unoptimized className="relative h-auto w-[70%]"/></div>}/><span className="absolute bottom-8 left-6 text-xs tracking-widest text-white/70 lg:left-16">04 / 06</span></section>;
}
