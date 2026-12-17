import { getT } from "../../features/i18n/server";
import Image from "next/image";
import { Decoration } from "./decoration";
import { Reveal } from "../motion/reveal";

export async function StorySection() {
  const { t } = await getT();
  return <section id="historia" className="relative isolate grid min-h-[80svh] content-center overflow-hidden bg-[#f9f5e9] px-6 py-24 text-[#17251d] sm:px-10 lg:px-16">
    <Decoration name="fern-frond" className="-right-12 top-10 -z-10 w-48 opacity-35 lg:w-72"/><Decoration name="banana-leaves" className="-left-20 -top-20 -z-10 w-56 opacity-25"/><Decoration name="turmeric-galangal" className="-bottom-12 -right-10 -z-10 w-48 opacity-65"/><Decoration name="frangipani" className="bottom-5 left-[45%] -z-10 w-24 opacity-45"/>
    <div className="mx-auto grid w-full max-w-[1200px] items-center gap-12 md:grid-cols-2 lg:gap-20"><Reveal><p className="mb-6 text-xs font-semibold tracking-[.2em] text-[#a75238]">{t("story.eyebrow")}</p><h2 className="font-[family-name:var(--font-eb-garamond)] text-[clamp(2.8rem,5.2vw,5.8rem)] leading-[.9] tracking-[-.035em]">{t("story.heading")}<br/><em className="font-normal text-[#a75238]">{t("story.emphasis")}</em></h2><div className="mt-8 max-w-md border-t border-[#09291c]/20 pt-6"><p className="leading-7 text-[#48544c]">{t("story.body")}</p><a href="#rytual" className="mt-6 inline-block border-b border-current pb-2 text-sm font-semibold">{t("story.cta")}</a></div></Reveal>
      <Reveal delay={110} className="relative mx-auto w-full max-w-[540px]"><div className="relative grid aspect-square place-items-center rounded-full border border-[#09291c]/10 bg-[#09291c]/5 p-[14%]"><div className="absolute inset-[8%] rounded-full border border-[#09291c]/10"/><div className="absolute inset-[17%] rounded-full border border-[#09291c]/10"/><Image src="/design/decorations/sumatra-island-graphic.svg" alt={t("story.mapAlt")} width={400} height={400} unoptimized className="relative h-auto w-[72%]"/><div className="absolute bottom-[16%] right-[4%] grid aspect-square w-[22%] place-content-center rounded-full bg-[#a75238] text-center text-[10px] font-semibold tracking-widest text-white">SUMATRA<span className="text-[8px]">INDONESIA</span></div></div><Decoration kind="decorations" name="leaf-sprig-left" className="-right-5 bottom-2 w-32 rotate-180 opacity-80"/><div className="mt-4 flex justify-between text-[10px] font-semibold tracking-widest text-[#48544c]"><span>02° S / 101° E</span><span>THE ISLAND OF FLAVOURS</span></div></Reveal></div>
    <span className="absolute bottom-8 left-6 text-xs tracking-widest text-[#48544c] lg:left-16">02 / 06</span>
  </section>;
}
