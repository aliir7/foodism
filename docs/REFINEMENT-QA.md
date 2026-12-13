# v1.1.0 regression checklist

Run `npm install`, `npm run typecheck`, `npm run build`, `npm run test`, `npx playwright install chromium`, `npm run test:e2e`, and `npm run build-storybook`.

- At 320, 390, 430, 768, 1024, 1440, 1920: inspect image scaling, hero silhouette, SVG promo and footer curves, no horizontal document overflow, no text overlap.
- On mobile and desktop: click add on one card three times without navigation; both DOM cart badges show ۳. Refresh; count persists. Add another product, decrement and delete from cart; count follows total quantity, not number of lines. Check variants with extras.
- Let hero autoplay without hover/focus for five seconds. Verify arrows and dots, loop, swipe, pause/play, tab visibility and reduced-motion behavior.
- Scroll product rail via touch or arrows. Ensure all six food images load. Check checkout and history from prior release.
- Review Storybook Foodism/Refinement: AutoplayHero, SVGSurfaces, InteractiveCart; use browser viewport resizing to inspect responsive CSS.

Verified in authoring environment: strict compile of pure cart-model/data/order files and seven Node assertions; TS/TSX syntax transpilation (32 files), asset alpha/dimensions, ZIP integrity. Full dependency-aware compile, Vitest/Playwright and pixel comparison are not verified: registry.npmjs.org DNS lookup fails in this environment. No claim of pixel-perfect match.
