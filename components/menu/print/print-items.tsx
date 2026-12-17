import type { MenuItem } from "../../../features/menu/types";

export function PrintItems({ items }: { items: MenuItem[] }) {
  return <ul>{items.map(([name, price, description],index) => <li key={`${name}-${index}`} className="break-inside-avoid border-b border-[#09291c]/12 py-2 print:py-[2.1mm]"><div className="flex items-baseline justify-between gap-2 font-semibold"><span>{name}</span>{price && <span className="shrink-0 text-[#91482e]">{price}</span>}</div>{description && <p className="mt-1 text-[11px] leading-snug text-[#48544c] print:mt-[.6mm] print:text-[9pt]">{description}</p>}</li>)}</ul>;
}

