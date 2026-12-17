import Image from "next/image";
import Link from "next/link";
import { getT } from "../../features/i18n/server";
import { Reveal } from "../motion/reveal";

export async function HomeHero() {
  const { t } = await getT();
  return (
    <section id="start" className="bg-[#f7f5ef] px-4 pb-8 pt-5 sm:px-8 lg:px-12 lg:pt-8">
      <div className="mx-auto grid max-w-[1440px] gap-3 lg:grid-cols-[.84fr_1.16fr]">
        <div className="relative isolate flex min-w-0 flex-col justify-center overflow-hidden rounded-[2rem] bg-[#19392d] px-6 py-12 text-[#f7f5ef] sm:px-10 lg:min-h-[590px] lg:px-12 xl:px-16">
          <Image src="/design/botanical/minangkabau-tapestry.svg" width={500} height={200} alt="" className="pointer-events-none absolute -bottom-5 right-0 -z-10 h-auto w-64 opacity-15" unoptimized />
          <Reveal><p className="mb-6 flex items-center gap-2 text-[11px] font-semibold tracking-[.13em] text-[#e9be78]"><span className="size-2 rounded-full bg-[#e9be78]" />{t("hero.eyebrow")}</p></Reveal>
          <Reveal delay={90}><h1 className="font-[family-name:var(--font-jakarta)] text-[clamp(2.6rem,4.6vw,5.25rem)] font-bold leading-[1.06] tracking-[-.065em]">{t("hero.heading")} <span className="block text-[#e9be78]">{t("hero.emphasis")}</span></h1></Reveal>
          <Reveal delay={170}><p className="mt-6 max-w-sm text-base leading-7 text-[#f7f5ef]/80">{t("hero.body")}</p></Reveal>
          <Reveal delay={240}><div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/menu" className="inline-flex min-h-12 items-center rounded-full bg-[#e9be78] px-6 text-sm font-bold text-[#19392d] transition-colors hover:bg-[#f5d69f]">{t("hero.cta")}</Link>
            <a href="#historia" className="inline-flex min-h-12 items-center rounded-full border border-white/30 px-5 text-sm font-medium transition-colors hover:bg-white/10">{t("hero.story")}</a>
          </div></Reveal>
        </div>
        <Reveal delay={130} className="relative min-h-[310px] overflow-hidden rounded-[2rem] sm:min-h-[430px] lg:min-h-[590px]">
          <Image src="/hero/set_1.jpg" alt={t("hero.foodAlt")} fill preload sizes="(min-width: 1024px) 57vw, 100vw" className="object-cover object-center" />
          <div className="absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-transparent" />
          <div className="absolute inset-x-5 bottom-5 flex items-center justify-between gap-2 sm:inset-x-8 sm:bottom-8">
            <span className="rounded-full bg-[#f7f5ef] px-4 py-2 text-[11px] font-bold tracking-wider text-[#19392d]">SUMATRA · INDONESIA</span>
            <a href="#historia" aria-label={t("hero.scroll")} className="grid size-12 place-items-center rounded-full bg-[#19392d] text-xl text-white transition-colors hover:bg-[#a44730]">↓</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
