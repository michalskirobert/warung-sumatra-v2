# Implementation report — 2026-12-17

Candidate: `1.0.0-beta.1`, not released. Active change: `build-warung-sumatra-v2`.

## Implemented

- Replaced the previous seven-section approximation with the six reference chapters (start, history, specialties, rempah, menu discovery, visit). Each chapter has a 100svh minimum, with natural height expansion. Original photos and logo, the approved SVG ornaments, valley artwork, local OFL fonts and brand graphics are used. The template is not imported at runtime.
- Added a native modal dialog for mobile navigation, a fixed three-action navigation bar, skip link, focus styles, progressive scroll motion, a two-stage desktop Rempah scene, and reduced-motion behavior. Both Rempah stages remain visible in the static/no-JS layout.
- The screen catalog has seven categories, search (including Polish diacritics), a clear action, no-results state, category anchors and scroll-based active category. The print route uses the same catalog and contains four A4 sheets with no phone, address or opening hours.
- Retained 52 base items and source prices. Added Timur at 40 PLN as a shared Bakmie/Nasi Goreng option, as inferred from the preceding conversation. Dorada timur remains 46 PLN because it is a separate source dish. Exact wording/placement of the new option must be confirmed against the updated menu. No unconfirmed dishes, prices or translations were fabricated.
- Removed conflicting opening hours and withheld the unknown Kacang allergen code; the latter is flagged for confirmation. Public restaurant contact and delivery/social URLs are taken from the supplied source/template.
- Set canonical origin to the previously used `https://warung-sumatra.pl` with an environment override; added route-specific canonicals. Kept the pinned framework versions; removed the unnecessary cache/prefetch config flags to reduce framework-specific complexity. Typecheck now runs Next type generation before TypeScript.
- `szablon/` is unchanged. Restored ignore rules for local references, generated state, caches and secrets. No commit, merge, push or deployment was performed.

## Verification

| Check | Result | Evidence / limitation |
| --- | --- | --- |
| Catalog and assets unit tests | PASS (6/6) | `NODE_PATH=/opt/nvm/versions/node/v22.16.0/lib/node_modules node --test tests/*.test.mjs` using available local TypeScript |
| Catalog TypeScript strict check | PASS | `tsc --strict --skipLibCheck --resolveJsonModule --esModuleInterop --moduleResolution bundler --module esnext --target es2022 --noEmit features/menu/catalog.ts features/menu/types.ts` |
| TSX syntax/transpilation | PASS | All three routes rendered by a temporary static JSX adapter; this is not the Next.js renderer or a full typecheck |
| Static visual layout | PASS | Chromium, all 3 routes at 320, 390, 768, 1440 px; no horizontal overflow or missing images in 12 checks; home contains 6 chapters at each width. Local Tailwind 4.1.10 compiler, not pinned Tailwind 4.3.3 |
| Static print proof | PASS | Chromium A4, 10 mm margins, no browser headers/footers: 4 pages; no clipped menu rows in visual proof; Timur appears twice at 40 PLN; Dorada timur 46 PLN. This is not a final press-ready menu |
| Dependency installation / Node 26 | BLOCKED | Only Node 22.16.0 available; npm registry DNS failed with EAI_AGAIN. No project node_modules. Shared machine-specific NurByte essentials and OpenSpec CLI are unavailable |
| Full Next.js typecheck / lint / build | NOT RUN | Target framework dependencies unavailable |
| Live browser functionality, runtime JS, screen-reader/zoom, reduced-motion toggle, metrics and independent QA/review | NOT VERIFIED | Static preview does not exercise hydration, dialog handlers, search, scroll-state or animation logic. Verify on exact production candidate |
| External link targets and brand guidelines | NOT VERIFIED | Source URLs retained; commercial use and external destination checks pending |

## Release gates

Before release, run the exact pinned toolchain and all checks in tasks.md, confirm hours, Kacang allergens and the revised menu source (including newer dishes and English/Indonesian translations), verify canonical host and all external links, and obtain independent QA/review. The website remains Polish in this candidate; no fake language switch is presented. The website print route follows the four-sheet v3 OpenSpec; any separate six-page multilingual print design is not silently substituted. OpenSpec is not archived.
