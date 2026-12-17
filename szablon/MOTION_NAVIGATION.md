# Motion & Navigation v3

Sześć rozdziałów o wysokości minimum `100svh`: otwarcie, historia, specjalności, przyprawy, odkrywanie menu, wizyta. Każdy rozdział może wydłużyć się ponad viewport, gdy wymagają tego treści lub dostępność.

Nawigacja mobile to pasek z trzema podstawowymi akcjami: „Odkrywaj”, „Menu”, „Odwiedź nas”. Pełne menu nawigacyjne otwiera się w warstwie overlay. Menu dań ma osobną wyszukiwarkę, poziomą nawigację po kategoriach i prosty przycisk do wydruku.

Dekoracje `deco-*` są niezależnymi, pasywnymi warstwami, możliwymi do przesuwania na osi Y z różnymi współczynnikami. W wersji docelowej React komponenty powinny opierać animację o natywny postęp scrolla i `requestAnimationFrame`, bez ciężkiego ciągłego JS. Pierwszy render i treść pozostają bez JS; animacje są progresywnym dodatkiem.

**Dostępność:** `prefers-reduced-motion`, bez scroll-jackingu, brak animacji dla interakcji wymagających precyzyjnego kliknięcia. Stały pasek na telefonie respektuje `safe-area-inset-bottom`. `touch-action` i przewijanie nie są blokowane.
