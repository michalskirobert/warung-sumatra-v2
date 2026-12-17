# Verification

Source candidate: `dab6ff1963261d1d60f4ab75f168a3470efcf250`

Preview: https://warung-sumatra-fgn4i8yzy-michalskiroberts-projects.vercel.app

Vercel deployment: dpl_J86Hv8gEuEtHLSeZVhcrCVZGMCdA — build completed.

| Check | Result |
| --- | --- |
| Yarn 4.12.0 immutable install | PASS (existing peer warnings remain) |
| ESLint | PASS |
| Production Webpack build / TypeScript | PASS |
| Data and locale resources | 8/8 PASS |
| Localized SSR across three routes, fallback and cookie override | 15/15 PASS |
| Deployed /, /menu and /menu/druk | HTTP 200 each |
| Deployed home HTML | Six section IDs retained |
| Deployed /menu HTML without script contents | 52 dish cards, seven categories, shared prices retained |
| Live browser category interactions, visual screenshots, accessibility, motion performance, A4 pagination | NOT VERIFIED |

The repository's historical template and print typography were retained; this preview proposes a different screen design. Master was not modified. The candidate uses Plus Jakarta Sans from the upstream OFL-licensed font, real food photos, separate components and feature modules. Full OpenSpec acceptance remains pending.

Existing ESLint/peer warnings were not in scope of this redesign. The visual review must compare the exact candidate preview above, not a mock-up.
