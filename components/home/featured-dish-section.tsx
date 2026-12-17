import Link from "next/link";
import { getT } from "../../features/i18n/server";
import { featuredDishes } from "../../features/menu/featured-dishes";
import { Reveal } from "../motion/reveal";
import { FeaturedDishCard } from "./featured-dish-card";

export async function FeaturedDishSection() {
  const { t } = await getT();
  return (
    <section id="specjalnosci" className="px-4 py-6 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1440px] rounded-[2rem] bg-[#19392d] px-5 py-10 text-[#f7f5ef] sm:px-9 lg:px-12 lg:py-14">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
          <Reveal><p className="mb-3 text-xs font-semibold tracking-[.12em] text-[#e9be78]">{t("featured.eyebrow")}</p><h2 className="font-[family-name:var(--font-jakarta)] text-[clamp(2rem,3.8vw,3.65rem)] font-bold leading-[1.12] tracking-[-.055em]">{t("featured.heading")} <span className="text-[#e9be78]">{t("featured.emphasis")}</span></h2></Reveal>
          <p className="max-w-sm text-sm leading-6 text-white/75">{t("featured.body")}</p>
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          {featuredDishes.map((dish, index) => <Reveal key={dish.nameKey} delay={index * 80}><FeaturedDishCard image={dish.image} name={t(dish.nameKey)} label={t(dish.label)} price={dish.price} alt={t("featured.photoAlt", { name: t(dish.nameKey) })} /></Reveal>)}
        </div>
        <Link href="/menu#dania" className="mt-7 inline-flex min-h-12 items-center rounded-full bg-[#e9be78] px-6 text-sm font-bold text-[#19392d] transition-colors hover:bg-[#f5d69f]">{t("featured.cta")}</Link>
      </div>
    </section>
  );
}
