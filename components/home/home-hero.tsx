import Image from "next/image";
import Link from "next/link";
import { Decoration } from "./decoration";
import { Reveal } from "../motion/reveal";
import { Parallax } from "../motion/parallax";

export function HomeHero() {
  return <section id="start" className="relative isolate flex min-h-[calc(100svh-4rem)] flex-col justify-end overflow-hidden md:justify-center bg-[#071e17] px-5 pb-24 pt-16 text-[#f8f4eb] sm:px-10 lg:px-16">
    <Parallax className="absolute -inset-y-[8%] inset-x-0 -z-20" strength={0.12}><Image src="/illustrations/sumatra-golden-valley.webp" alt="Ilustracja doliny Sumatry z domem Minangkabau" fill preload sizes="100vw" className="object-cover object-[62%_center]" /></Parallax>
    <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#071e17]/95 via-[#071e17]/55 to-[#071e17]/20 md:bg-gradient-to-r md:from-[#071e17]/90 md:via-[#071e17]/50 md:to-[#071e17]/10" />
    <Decoration name="rainforest-canopy" className="-top-10 -left-12 w-[42%] opacity-70" />
    <Decoration name="palm-frond" className="-right-20 -top-20 w-[50%] rotate-12 opacity-80 lg:w-[33%]" />
    <Decoration name="minangkabau-tapestry" className="left-7 top-24 w-40 opacity-60 lg:w-64" />
    <Decoration name="rafflesia-sumatra" className="-right-5 bottom-16 w-32 opacity-85 sm:w-52 lg:bottom-8 lg:right-12 lg:w-64" />
    <Image src="/illustrations/banana-rainforest-foliage.webp" alt="" aria-hidden="true" width={600} height={400} className="pointer-events-none absolute -bottom-16 -left-24 h-auto w-72 opacity-80 lg:w-[440px]" />
    <div className="relative mx-auto w-full max-w-[1440px] py-8 md:py-12"><Reveal><p className="mb-6 flex items-center gap-3 text-[10px] font-semibold tracking-[.18em] text-[#e5b76a] sm:text-xs"><span className="h-px w-8 bg-current"/> WITAJ W WARUNG SUMATRA · POZNAŃ</p></Reveal><Reveal delay={100}><h1 className="font-[family-name:var(--font-eb-garamond)] text-[clamp(3.15rem,6.8vw,7.2rem)] leading-[.9] tracking-[-.045em]">Smak, który<br /><em className="font-normal text-[#e5b76a]">przenosi.</em></h1></Reveal><Reveal delay={180}><p className="mt-7 max-w-md text-sm leading-7 text-[#f8f4eb]/90 sm:text-lg">Mała podróż na wielką wyspę. Odkryj prawdziwą kuchnię Indonezji — pełną aromatu, ognia i historii.</p></Reveal><Reveal delay={250}><div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap"><Link href="/menu" className="rounded-full bg-[#e5b76a] px-6 py-3.5 text-sm font-semibold text-[#071e17] hover:bg-[#f2d49d]">Odkryj nasze menu ↗</Link><a href="#historia" className="rounded-full border border-white/55 px-6 py-3.5 text-sm font-semibold hover:bg-white/10">Poznaj naszą historię →</a></div></Reveal></div>
    <div className="absolute inset-x-5 bottom-20 flex justify-between md:bottom-8 text-[10px] tracking-[.16em] text-white/75 sm:inset-x-10 lg:inset-x-16"><span>01 / 06 — SMAKI SUMATRY</span><a href="#historia" className="hidden sm:inline">Przewiń, by odkryć ↓</a></div>
  </section>;
}
