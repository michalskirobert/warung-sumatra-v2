import Link from "next/link";
import Image from "next/image";
import { getT } from "../../features/i18n/server";
import { categories, categoryDecorations } from "../../features/menu/catalog";
import { Reveal } from "../motion/reveal";

export async function MenuCallout() {
  const { t } = await getT();
  return (
    <section id="odkrywaj" className="px-5 pb-16 sm:px-8 lg:px-12 lg:pb-24">
      <div className="mx-auto max-w-[1180px]">
        <Reveal className="mb-7 flex flex-wrap items-end justify-between gap-5">
          <div><p className="mb-3 text-xs font-semibold tracking-wider text-[#a44730]">{t("callout.eyebrow")}</p><h2 className="font-[family-name:var(--font-jakarta)] text-[clamp(2rem,3.8vw,3.65rem)] font-bold leading-tight tracking-[-.055em]">{t("callout.heading")}?</h2><p className="mt-3 max-w-lg text-sm leading-6 text-[#506258]">{t("callout.body")}</p></div>
          <Link href="/menu" className="inline-flex min-h-12 items-center rounded-full bg-[#19392d] px-6 text-sm font-bold text-white transition-colors hover:bg-[#a44730]">{t("callout.cta")}</Link>
        </Reveal>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {categories.map((category, index) => <Reveal key={category.id} delay={Math.min(index, 4) * 55}><Link href={`/menu#${category.id}`} className="group relative isolate flex min-h-32 flex-col justify-end overflow-hidden rounded-2xl border border-[#19392d]/10 bg-white/70 p-4 transition-colors hover:bg-[#e9e9d9] sm:p-5"><Image src={`/design/botanical/${categoryDecorations[category.id]}.svg`} alt="" width={100} height={100} unoptimized className="pointer-events-none absolute -right-2 -top-3 -z-10 h-auto w-24 opacity-75 motion-safe:transition-transform motion-safe:group-hover:-rotate-6" /><span className="mb-2 text-[11px] font-semibold text-[#a44730]">0{index + 1}</span><span className="flex items-end justify-between gap-2 font-[family-name:var(--font-jakarta)] text-base font-bold tracking-tight sm:text-lg">{t(`catalog.${category.id}.title`)}<span aria-hidden="true">↗</span></span></Link></Reveal>)}
        </div>
      </div>
    </section>
  );
}
