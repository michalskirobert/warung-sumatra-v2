import Image from "next/image";
import Link from "next/link";

export function FeaturedDishCard({ image, name, label, price, alt }: { image: string; name: string; label: string; price?: string; alt: string }) {
  return (
    <Link href="/menu#dania" className="group block rounded-[1.5rem] bg-[#f7f5ef] p-2 text-[#19392d] outline-offset-4">
      <div className="relative aspect-[5/4] overflow-hidden rounded-[1.1rem]">
        <Image src={image} alt={alt} fill sizes="(min-width: 768px) 31vw, 85vw" className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105" />
        <span className="absolute right-3 top-3 rounded-full bg-[#f7f5ef] px-3 py-1.5 text-sm font-bold tabular-nums">{price}</span>
      </div>
      <div className="flex items-center justify-between gap-3 p-4">
        <div className="min-w-0"><p className="mb-1 text-[10px] font-bold tracking-wide text-[#a44730]">{label}</p><h3 className="font-[family-name:var(--font-jakarta)] text-lg font-bold tracking-tight sm:text-xl">{name}</h3></div>
        <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-full border border-[#19392d]/20 text-lg motion-safe:transition-transform motion-safe:group-hover:rotate-12">↗</span>
      </div>
    </Link>
  );
}
