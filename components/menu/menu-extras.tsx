export function MenuExtras({ title, items }: { title: string; items: string[][] }) {
  return (
    <div className="mt-5 rounded-2xl bg-[#e9e9d9] p-5 sm:p-6">
      <h3 className="mb-3 font-[family-name:var(--font-jakarta)] text-lg font-bold tracking-tight">{title}</h3>
      <ul className="grid gap-x-7 sm:grid-cols-2">
        {items.map(([name, price]) => <li key={name} className="flex items-start justify-between gap-3 border-b border-[#19392d]/10 py-2.5 text-sm leading-5"><span>{name}</span>{price && <span className="shrink-0 font-bold tabular-nums text-[#a44730]">{price}</span>}</li>)}
      </ul>
    </div>
  );
}
