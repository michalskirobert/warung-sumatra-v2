import Image from "next/image";
import type { MenuItem } from "../../features/menu/types";
import { menuPhotos } from "../../features/menu/menu-photos";

export function MenuItemCard({ item }: { item: MenuItem }) {
  const [name, price, description, photo] = item;
  const image = photo ? menuPhotos[photo] : undefined;
  return (
    <li className="group flex min-w-0 gap-4 rounded-2xl border border-[#19392d]/10 bg-white p-4 motion-safe:transition-[transform,border-color] motion-safe:duration-200 motion-safe:hover:-translate-y-0.5 hover:border-[#19392d]/30">
      {image && <div className="relative size-[76px] shrink-0 overflow-hidden rounded-xl sm:size-24"><Image src={image} alt={name} fill sizes="96px" className="object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105" /></div>}
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <h3 className="min-w-0 flex-1 font-[family-name:var(--font-jakarta)] text-[15px] font-bold leading-snug tracking-[-.025em] sm:text-base">{name}</h3>
          {price && <span className="shrink-0 text-sm font-bold tabular-nums text-[#a44730]">{price}</span>}
        </div>
        {description && <p className="mt-1.5 text-sm leading-6 text-[#506258]">{description}</p>}
      </div>
    </li>
  );
}
