import Image from "next/image";

export function Decoration({ name, className = "", kind = "botanical" }: { name: string; className?: string; kind?: "botanical" | "decorations" }) {
  return <Image aria-hidden="true" alt="" src={`/design/${kind}/${name}.svg`} width={500} height={500} unoptimized className={`pointer-events-none absolute h-auto select-none ${className}`} />;
}
