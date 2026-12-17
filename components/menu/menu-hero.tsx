import Image from "next/image";
import { getT } from "../../features/i18n/server";
import { Reveal } from "../motion/reveal";

export async function MenuHero() {
  const { t } = await getT();
  return (
    <section className="mx-auto max-w-[1440px] px-4 py-5 sm:px-8 lg:px-12 lg:py-8">
      <div className="grid overflow-hidden rounded-[1.75rem] bg-[#19392d] text-[#f7f5ef] md:grid-cols-[1.05fr_.95fr]">
        <Reveal className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
          <p className="mb-3 text-xs font-semibold tracking-widest text-[#e9be78]">{t("menu.eyebrow")}</p>
          <h1 className="font-[family-name:var(--font-jakarta)] text-[clamp(2rem,4vw,4rem)] font-bold leading-[1.08] tracking-[-.055em]">{t("menu.heading")} <span className="block text-[#e9be78]">{t("menu.emphasis")}</span></h1>
          <p className="mt-4 max-w-md text-sm leading-6 text-white/80">{t("menu.intro")}</p>
        </Reveal>
        <div className="relative min-h-44 md:min-h-[280px]">
          <Image src="/hero/set_1.jpg" alt={t("hero.foodAlt")} fill preload sizes="(min-width: 768px) 48vw, 100vw" className="object-cover" />
        </div>
      </div>
    </section>
  );
}
