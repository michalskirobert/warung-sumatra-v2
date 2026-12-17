"use client";

export function PrintButton() {
  return <button type="button" onClick={() => window.print()} className="rounded-full bg-[#09291c] px-5 py-2 text-xs font-semibold text-white">Drukuj / zapisz PDF</button>;
}
