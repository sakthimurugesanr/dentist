# Smilecraft Dental Care

A complete Next.js App Router website with TypeScript, Tailwind CSS, next-themes, Motion, Lucide, React Hook Form, Zod, date-fns, and Next/Image. Server components provide page content; small client components handle search, theme, gallery, and forms.

## Run locally

Requires Node.js 20.9+ and npm.

```sh
cd smilecraft-dental
npm install
cp .env.example .env.local
npm run dev
```

Windows PowerShell: use `Copy-Item .env.example .env.local`. If script execution is restricted, use `npm.cmd` in place of `npm`.

```sh
npm run lint
npx tsc --noEmit
npm run build
npm start
```

The initial scaffold was created using `npx create-next-app@latest smilecraft-dental --typescript --tailwind --eslint --app --src-dir --use-npm --yes`. The lockfile records installed compatible versions.

## Pages and features

- Home, about, treatments with search/categories and 12 individual detail pages.
- Dentist role directory and 3 sample profiles with no fabricated names or credentials.
- Three-step appointment enquiry, contact form, pricing, filterable/lightbox gallery.
- Searchable education journal and 6 individual articles, locations and 2 sample branches.
- Privacy, terms, cancellation, accessibility, custom 404, loading and error boundaries.
- Light/dark/system appearance, persisted theme, mobile menu, keyboard focus, reduced motion.
- Metadata, canonical links, generated Open Graph image, sitemap and robots.

## Clinic configuration

Content lives in `src/data/content.ts`; education articles live in `src/data/editorial.ts`. Set `NEXT_PUBLIC_SITE_URL` to the final HTTPS origin before building. Add verified contact information in `.env.local` and actual branch, clinician, pricing, business-hour and policy information in the central data configuration before launch. Prices accept INR numeric amounts or `null`; null is rendered as an estimate after consultation.

Sample branches and roles are explicitly labelled. No patient counts, success rates, awards, review ratings, qualifications, consented results, or emergency coverage are invented. Treatment outcomes remain empty until real patient images and documented consent are supplied. The before/after comparison slider is intentionally not active without these assets. Maps, WhatsApp, social links and calling links require real contact/location information, and are not represented by fake links.

## Appointment and contact delivery

This is an **enquiry workflow**, not a confirmed booking system. `/api/availability` explicitly returns enquiry mode and no reserved slots. Date preferences are limited to today through 180 days ahead. Server validation rejects malformed data, unsupported selections, past/impossible dates, absent consent, oversized requests, and honeypot submissions.

By default `/api/appointments` and `/api/contact` return **503** with an honest message: no delivery service is configured and nothing has been sent or booked. To enable delivery, set `ENQUIRY_WEBHOOK_URL` to an HTTPS clinic-controlled/approved processor endpoint, and optionally `ENQUIRY_WEBHOOK_TOKEN`. A successful response is shown only after that endpoint acknowledges with HTTP 2xx. Payload includes a random reference, `kind`, form fields and `status: Pending`. No patient details are logged or returned through public read APIs.

The endpoint must durably process the `Idempotency-Key` header to avoid duplicate deliveries across retries, multiple app instances, and network timeouts. In-process rate limiting (10 attempts per 10 minutes per hashed forwarded IP), replay cache, and in-flight deduplication are included for a single process. **For multi-instance deployment, replace them with shared durable storage and proxy-level rate limits.** Trust `x-forwarded-for` only behind a sanitizing trusted proxy. No database is connected or implied.

To introduce confirmed appointments, integrate real branch/dentist availability and authenticated administration, use PostgreSQL transactions and a unique/exclusion constraint for overlapping slots, and notify only after commit. This repository deliberately does not switch to confirmed booking merely because a database environment variable exists. No appointment collision is possible in the current mode because it does not reserve appointments. Payment and clinical records are outside this implementation.

## Production deployment

Deploy this Next.js project to a Node.js-capable Next.js host (for example Vercel) or a managed Node server. A static-only host cannot run the form route handlers. Set the environment variables before building; public environment values are inlined into client code. Then run `npm ci`, `npm run lint`, `npm run build`, and `npm start`. Use HTTPS at the reverse proxy, secure secrets, an approved enquiry processor, backups/retention for downstream records, and restricted administrative access.

No public deployment has been created. This project retains the specifically requested Next.js runtime rather than migrating it to the Sites Cloudflare/Vinext runtime.

Search indexing is disabled by default via `INDEX_SITE=false`. Keep it disabled until verified clinic details, clinically reviewed educational content, and legally reviewed policies are ready. Local business and dentist structured data are intentionally withheld until real details exist. Do not publish fictional addresses or credentials as JSON-LD.

Security headers include CSP, frame protection, MIME sniffing protection, referrer policy and restricted browser permissions. Inline scripts are permitted for Next.js/theme hydration; a strict nonce-based CSP is a recommended deployment hardening step. Configure HSTS at the HTTPS edge, distributed rate limits, approved data processors, monitoring that excludes patient data, and appropriate Indian privacy/healthcare review. Generated policies are drafts, not legal advice or certification.

## Assets and educational references

Hero: [Woman Having Dental Check-up, Cedric Fauntleroy, Pexels](https://www.pexels.com/photo/woman-having-dental-check-up-3845657/) under the [Pexels license](https://www.pexels.com/license/).

Other illustrative photos are loaded from images.unsplash.com, under the [Unsplash license](https://unsplash.com/license). Photo identifiers are centralized in content and components. Replace stock photography with approved clinic photos before launch; retain source/license records. No stock person is represented as actual clinic staff. No stock image is a before/after patient result.

Patient education links to NHS primary references for [dental treatments](https://www.nhs.uk/live-well/healthy-teeth-and-gums/dental-treatments/), [root canal treatment](https://www.nhs.uk/tests-and-treatments/root-canal-treatment/), [braces](https://www.nhs.uk/tests-and-treatments/braces/), and [tooth cleaning](https://www.nhs.uk/live-well/healthy-teeth-and-gums/how-to-keep-your-teeth-clean/). Clinic clinical review is pending and no reviewer/date is fabricated. UK funding/eligibility rules are not presented as applicable in India.

## Verification limits

See `VERIFICATION.md` for the checks performed. Lighthouse targets are goals, not claimed scores. Independent screen-reader testing, real clinic content verification, clinical/legal review, and production delivery testing remain launch work.
