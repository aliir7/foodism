# QA checklist
- npm install generates public/mockServiceWorker.js; ensure this file is served with JavaScript MIME type.
- Build, Storybook build, unit tests and Chromium E2E must pass before publishing.
- Compare home screenshots with reference.png; review hero silhouette, food cutouts, curve continuity, logo, spacing, nav and footer. Internal pages use inner-pages-concept.png as inspiration, not a pixel baseline.
- Check 320 / 390 / 430 / 768 / 1024 / 1440 / 1920 widths for overflow; check keyboard navigation, focus, reduced motion and screen reader labels.
- Check customized order totals, quantity limits, cart persistence, empty cart, favorites, order history, API failures and checkout validation.
- Known limitations: provisional food assets, fallback typography, fictional login and order tracking, no real discounts or payment, no browser-verified pixel match. Storybook currently covers core components and patterns rather than all page states.
