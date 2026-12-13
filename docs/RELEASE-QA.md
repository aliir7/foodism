# Foodism v1.2.2 — Release QA

## Evidence
- v1.2.1: [QA run](https://github.com/aliir7/foodism/actions/runs/49097114738) passed 14 unit tests and 34 E2E tests. Vercel reported success on ddfdb32. A production-only audit found zero vulnerabilities; three remaining findings were confined to Vitest development tooling.
- v1.2.2: [security QA run](https://github.com/aliir7/foodism/actions/runs/49097439639) passed clean npm ci, 14 unit tests, both builds, and 34 Playwright tests. Full and production npm audits both reported zero vulnerabilities. The lockfile published by this run is 9f359f2.
- The final maintenance commit removes the temporary write-enabled lock publishing job, enforces npm ci in Vercel, and waits for image decoding before screenshots. No application runtime logic or dependency changes after the tested lockfile.

## Visual QA
Screenshots are produced on desktop and mobile, including hero slide 2, about, cart, checkout, confirmation and toast. The home checks cover 320, 390, 430, 768, 1024, 1440 and 1920 pixels. Visual review is not an approved pixel baseline. An earlier cart screenshot was taken before the food image decoded; the new capture helper explicitly waits for images and fonts.

## Reproduction
Node 22.12+ (22.x on Vercel), npm ci, npm run typecheck, npm test, npm run build, npm run build-storybook, npx playwright install chromium, npm run test:e2e. npm audit --omit=dev and npm audit check the current locked dependency graph. Audit findings can change over time.

## Scope
Fictional portfolio storefront, local mock API, no real payments or customer data. Vercel direct API access returned 404 in the authoring session; use GitHub's Vercel status and the project's deployment dashboard for deployment confirmation.
