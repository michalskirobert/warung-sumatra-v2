import Image from "next/image";
import { getT } from "../../features/i18n/server";
import { Reveal } from "../motion/reveal";

export async function StorySection() {
  const { t } = await getT();
  return (
    <section id="historia" className="px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
      <div className="mx-auto grid max-w-[1180px] items-center gap-8 md:grid-cols-[1fr_.85fr] lg:gap-20">
        <Reveal className="relative aspect-[5/4] overflow-hidden rounded-[1.75rem]">
          <Image src="/illustrations/sumatra-golden-valley.webp" fill sizes="(min-width: 768px) 48vw, 100vw" alt={t("hero.alt")} className="object-cover" />
          <span className="absolute bottom-4 left-4 rounded-full bg-[#f7f5ef] px-4 py-2 text-xs font-semibold text-[#19392d]">SUMATRA · MINANGKABAU</span>
        </Reveal>
        <Reveal delay={100}>
          <p className="mb-4 text-xs font-semibold tracking-[.12em] text-[#a44730]">{t("story.eyebrow")}</p>
          <h2 className="font-[family-name:var(--font-jakarta)] text-[clamp(2rem,3.8vw,3.65rem)] font-bold leading-[1.1] tracking-[-.055em]">{t("story.heading")} <span className="text-[#a44730]">{t("story.emphasis")}</span></h2>
          <p className="mt-5 max-w-lg text-base leading-7 text-[#506258]">{t("story.body")}</p>
          <a href="#rytual" className="mt-6 inline-flex min-h-12 items-center rounded-full border border-[#19392d]/25 px-5 text-sm font-semibold transition-colors hover:bg-[#19392d] hover:text-white">{t("story.cta")}</a>
        </Reveal>
      </div>
    </section>
  );
}
