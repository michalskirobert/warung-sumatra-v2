import { getT } from "../../features/i18n/server";
import type { ReactNode } from "react";
import { Reveal } from "../motion/reveal";

export async function RitualScene({ first, second, art }: { first: ReactNode; second: ReactNode; art: ReactNode }) {
  const { t } = await getT();
  return (
    <div className="relative mx-auto grid w-full max-w-[1200px] items-start gap-8 py-16 lg:grid-cols-[1.05fr_.95fr] lg:gap-16 lg:py-24">
      <div>
        <p className="mb-6 text-xs font-semibold tracking-[.2em] text-[#e5b76a]">{t("ritual.eyebrow")}</p>
        <Reveal className="flex flex-col justify-center py-8 lg:min-h-[60svh]">{first}</Reveal>
        <Reveal className="flex flex-col justify-center border-t border-[#e5b76a]/25 py-10 lg:min-h-[55svh]">{second}</Reveal>
        <div className="mt-5 max-w-md border-t border-[#e5b76a]/35 pt-4 text-[10px] font-semibold tracking-[.2em] text-[#e5b76a]">
          {t("ritual.rhythm")}
        </div>
      </div>
      <div className="lg:sticky lg:top-32 lg:self-start">
        <Reveal delay={90}>{art}</Reveal>
      </div>
    </div>
  );
}
