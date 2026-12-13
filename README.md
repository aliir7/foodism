# Foodism · فودیسم
React 19 / TypeScript / Vite / Tailwind CSS 4 / RTL / Mobile First. A fictional portfolio storefront; no real backend, payments or authentication.

## Run (Node 22 recommended)
```sh
npm install
npm run dev
npm run storybook
npm run typecheck
npm run test
npx playwright install chromium
npm run test:e2e
npm run build
npm run build-storybook
```
`postinstall` generates the official MSW service worker in public. If scripts were disabled, run `npx msw init public --save` manually. Mock API requires localhost or HTTPS. For production, serve dist via HTTPS with SPA fallback; publish storybook-static independently.

## Features
Home, category routes, menu search and sorting, product customization, persistent cart, checkout, simulated order tracking, favorites, demo profile, order history, offers, contact, about, 404. MSW GET /api/products and POST /api/orders; TanStack Query handles catalog and order mutation. Zustand persists locally. No payment gateway or real user accounts. Do not enter real personal data. Clear site storage to reset demo.

## Design
Purple/yellow/cream brand, curved SVG sections, responsive cards, mobile bottom navigation. Reference artwork: reference.png and docs/inner-pages-concept.png. Food assets are generated standalone food cutouts with transparent backgrounds; see v1.1.0 notes. Typography uses locally hosted Dastkhat Variable WOFF2 (100–900, OFL 1.1); the English brand mark retains its separate type treatment. Storybook covers foundations, cards, buttons, shapes, brand, banner, quantity and order summary.

## Verification
The authoring environment cannot resolve registry.npmjs.org; dependency installation, type checking with dependencies, actual browser rendering, production build and Storybook build have not been verified. Tests are supplied for local execution. Visual tests capture full-page screenshots at 7 widths; no approved pixel baseline exists yet. Review output in test-results. See docs/QA.md.

## v1.1.0 — Visual refinement
- Six newly generated isolated food photos with real alpha, 512×512 WebP canvases. No screenshot slices in the live UI. The source sheet is 1536×1024, so these are not native 800px/1600px individual photos.
- SVG paths for hero, banner, footer and inner-page header; mobile/desktop variants. Decorative paths clipped to the SVG banner.
- A single total-quantity selector drives header and mobile cart badges. Product card add buttons are independent of navigation and show item count.
- Native React autoplay (5 seconds), manual controls, loop, touch swipes, pause on hover/focus, visibility and reduced motion. Native scroll-snap rail with arrows and swipe; six mock items allow desktop overflow. No new dependencies.
- Added regression tests and Storybook examples. `cart-model` was compiled with the installed TypeScript compiler and seven direct Node assertions passed; full TS/TSX syntax check passed. Dependency-based build and browser tests remain unverified due to DNS failure.

## v1.1.1-rc.1 — QA & visual polish
See [candidate QA notes](docs/V1.1.1-QA.md). Release is pending verification.

## v1.2.0 — Portfolio experience
Layered hero crossfade, progress controls, order steps, refined cart and checkout, brand story and designer credit, accessible lightweight toast notifications. Mock-only ordering retained.

## v1.2.1 — Release stabilization
QA selectors scoped to the hero, synchronized slide timer and progress, swipe axis filtering, Docgen 0.9.1 scoped override (replaces glob with tinyglobby), Node 22, clean-install workflow, audit reports, and visual journey snapshots. CI generates the initial lockfile and publishes only that file after all tests pass, only for the unchanged main commit. Subsequent installs use npm ci. npm audit fix is non-forced; unresolved advisories require review.

## v1.2.2 — Test tooling security
Upgrade Vitest to 5.1.2 to address the audit findings in Vitest, @vitest/mocker and tinypool. Vitest 5.1.2 supports the installed Vite 6.4 series and requires Node 22.12+ (within the project's Node 22.x environment). The temporary security branch regenerates the lockfile and runs clean installation, audits, unit tests, app/Storybook builds and E2E before merging. CI rejects high/critical advisories and mismatched lockfiles on main.

Verified security release: [QA run](https://github.com/aliir7/foodism/actions/runs/49097439639) reported 14/14 unit tests, 34/34 browser tests, zero npm audit findings (including development dependencies), and no deprecated packages. The verified lockfile is committed. CI and Vercel now use npm ci; the temporary lockfile-writing job has been removed. See [release QA](docs/RELEASE-QA.md).

## v1.3.0 — Offers and contact

- 14 standalone items, four fixed deals and a three-step meal builder. The menu prices in `src/data.ts` drive pricing in `src/deals.ts`. MSW revalidates the composition and recalculates totals.
- One code per order. FOOD15 takes 15% off eligible standalone items from 300,000 tomans. DUO20 takes an additional 20% off the discounted duo meal. Delivery is excluded. See `src/order.ts` for the campaign cutoff (Tehran time).
- Configure the sample branch in `src/branch.tsx` before using real contact details. Leave tel and instagramUrl empty for inactive destinations. The map uses Leaflet with OpenStreetMap tiles and a labeled schematic if tiles are unavailable. Contact requests are simulated locally by MSW and are not delivered.
- Offers and Contact load separately. Motion respects reduced motion preferences. The home page and checkout do not load Leaflet or Motion on first visit.

## v1.4.0 — Mobile navigation and account preview

- The hosting project's Node setting controls production builds. Verified locally on Node 26. CI also checks compatibility with Node 22.
- The homepage preloads the first hero image and the mock API worker starts on demand. Section reveals respect reduced motion.
- `/account` and `/auth` share a simulated phone flow. Enter an example 11-digit Iranian mobile number and use the six digits displayed on screen. Codes expire in two minutes and can be reissued after 30 seconds. No SMS, remote authentication or access control is provided. Only a masked phone label persists for the login preview. Orders and favorites remain device-local.
- Invalid routes, menu categories and products show a branded 404 view inside the SPA.

## v1.5.0 — Offers, notifications and order tracking

- The RTL carousel shares controls between the homepage and Offers. Combos show one, two or three cards depending on available width. The mobile dock follows the active route. Favorite and cart removal notices include an undo action.
- The demo clock starts when the mock API creates the order. Preparation starts at 10 seconds, dispatch at 45 seconds and delivery at 90 seconds. Refreshing the page resumes from the saved timestamp. The route is a local illustration with no geolocation or courier service.
- New receipts preserve line amounts, shipping and the applied discount. Reordering adds the same items and extras to the current cart at current menu prices, without reapplying a previous coupon.
