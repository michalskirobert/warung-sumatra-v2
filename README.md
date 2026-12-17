# Warung Sumatra — Botanical Immersion

Development candidate: `1.0.0-beta.1`.

The approved v3 design and source menu remain under `szablon/` (reference only). Application requirements are in `openspec/changes/build-warung-sumatra-v2/`; current verification results are in `implementation-report.md` in that change.

## Run locally

Use Node.js 26 and the pinned Yarn 4.12.0. From the project root:

```sh
corepack enable
yarn install --immutable
yarn dev
```

Open `http://localhost:3000`. To verify the candidate:

```sh
yarn test
yarn typecheck
yarn lint
yarn build
yarn start
```

Routes: `/`, `/menu`, `/menu/druk`. The print view uses A4, 100% scale, approximately 10 mm margins, with browser headers and footers disabled. The menu catalog is maintained in `features/menu/data/menu.json`; both screen and print views share it.

`NEXT_PUBLIC_SITE_URL` overrides the canonical origin (default `https://warung-sumatra.pl`). No credentials, external fonts, CDN, ordering backend or reservations are required.

This is not a production release: actual Next.js build and browser interaction checks remain pending. See the implementation report before deployment.
