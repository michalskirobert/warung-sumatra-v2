import Image from "next/image";
import { getT } from "../../features/i18n/server";
import { Reveal } from "../motion/reveal";

export async function RitualSection() {
  const { t } = await getT();
  return (
    <section id="rytual" className="px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
      <div className="mx-auto grid max-w-[1180px] gap-4 md:grid-cols-2">
        <Reveal className="relative isolate overflow-hidden rounded-[1.75rem] bg-[#e9e9d9] p-7 sm:p-10">
          <div className="relative mb-5 aspect-[2/1]"><Image src="/design/botanical/lemongrass-bundle.svg" alt="" fill unoptimized className="object-contain" /></div>
          <p className="text-xs font-semibold tracking-wider text-[#a44730]">{t("ritual.firstLead")}</p>
          <h2 className="mt-3 font-[family-name:var(--font-jakarta)] text-3xl font-bold leading-tight tracking-[-.045em] sm:text-4xl">Rempah. {t("ritual.firstHeading")}</h2>
          <p className="mt-4 max-w-md text-sm leading-7 text-[#506258]">{t("ritual.firstBody")}</p>
        </Reveal>
        <Reveal delay={100} className="relative isolate overflow-hidden rounded-[1.75rem] bg-[#a44730] p-7 text-[#f7f5ef] sm:p-10">
          <div className="relative mb-5 aspect-[2/1]"><Image src="/design/botanical/red-chilies.svg" alt="" fill unoptimized className="object-contain" /></div>
          <p className="text-xs font-semibold tracking-wider text-[#f7f5ef]/85">{t("ritual.secondLead")}</p>
          <h3 className="mt-3 font-[family-name:var(--font-jakarta)] text-3xl font-bold leading-tight tracking-[-.045em] sm:text-4xl">{t("ritual.fire")} {t("ritual.secondHeading")}</h3>
          <p className="mt-4 max-w-md text-sm leading-7 text-white/85">{t("ritual.secondBody")}</p>
        </Reveal>
      </div>
    </section>
  );
}
