# Design

- Palette: Rice #F7F5EF, Forest #19392D, Chili #A44730, Gold #E9BE78, Botanical #E9E9D9.
- Screen headings: Plus Jakarta Sans variable 200–800, OFL 1.1, original Google Fonts repository blob 0cb13a998ed525ba226d911b10d6c4c4f923a961. Inter body. No external runtime fonts. Retain EB Garamond for print only.
- Responsive layout: desktop split hero, food photo, compact sections, authentic Minangkabau details, natural whitespace instead of forced full-height scenes.
- Menu: all categories in SSR, client selection via validated URL hash, search across all categories, back/forward support, category-specific animation and accessible navigation. No continuous scroll listener for category selection.
- Motion: native IntersectionObserver/Web Animations reveal, bounded hover transforms, respect reduced motion. No scroll hijacking, backdrop blur or scroll-driven layout mutation.
- Preserve source catalogue, prices, allergen caveats, contact links, PL/EN/ID and printed menu routes.
