# Verification

Checked on 26 October 2026 using the installed Node.js and locked dependencies.

- `npm run lint`: passed with no warnings or errors.
- `npx tsc --noEmit`: passed; the final Next.js build also passed its TypeScript stage.
- `npm run build`: passed, with 46 generated build entries including metadata and special routes.
- `node scripts/verify.mjs` against the production server: all **37 content pages** returned 200, all 38 discovered internal link targets were covered, custom and unknown-treatment 404s worked, canonical metadata and generated Open Graph image passed, all homepage image requests returned images successfully.
- API checks passed for disconnected delivery (503), consent, past and impossible dates, unsupported time preferences, honeypot, malformed JSON, content type, cross-origin rejection (403), enquiry-only availability, and rate limiting (429 with Retry-After).
- `node scripts/verify-delivery.mjs`: mocked delivery acknowledgement, stable replay reference, downstream failure and concurrent duplicate rejection passed. No test message was transmitted externally.
- Browser: required fields and consent blocked continuation; date selection worked; all three appointment steps and summary were inspected; a separate send action was required; unconfigured service displayed an honest no-delivery error.
- Browser: light and dark appearance inspected, treatment search returned the intended service, patient-results category displayed its empty consent state, native modal lightbox trapped focus and supported arrow navigation/Escape.
- Desktop homepage inspected at a 1280px viewport; compact navigation and stacked layout also inspected in the narrower app preview. No horizontal overflow was observed in those views. CSS includes mobile breakpoints, but a full device matrix at 320/375/430/768/1024/1440/1920px was not exercised.
- Saved desktop visual record: `docs/homepage-desktop.jpg`.

Not measured: Lighthouse scores, Core Web Vitals under real network conditions, independent screen-reader compatibility, legal compliance, actual clinical outcomes, external enquiry delivery, database transactions or confirmed-booking collisions. Confirmed reservations are deliberately unavailable in the current enquiry-only implementation.

Launch requires verified clinic content and contact details, consented clinic/patient photography where applicable, clinical/legal review, an approved enquiry processor, HTTPS hosting and production infrastructure hardening described in README.md.

