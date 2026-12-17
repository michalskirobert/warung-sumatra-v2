"use client";

export function MenuEmptyState({ onClear }: { onClear: () => void }) {
  return (
    <div className="my-8 border-y border-[#09291c]/15 py-10 text-center">
      <h2 className="font-[family-name:var(--font-eb-garamond)] text-4xl">Nie znaleziono dań</h2>
      <p className="mt-3 text-sm text-[#48544c]">Spróbuj innej nazwy lub składnika.</p>
      <button onClick={onClear} className="mt-5 rounded-full bg-[#09291c] px-5 py-3 text-sm text-white">Pokaż pełne menu</button>
    </div>
  );
}
