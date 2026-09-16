# Live online classes — implementation and activation handoff

Date: 2026-09-16. Branch: `feat/live-online-classes`.
Starting SHA: `d765761c1bdd7027b3957ae065a4b402ad415d31`.

Status: website implementation ready; live online activation and full runtime
acceptance remain blocked on owner configuration. No Production deployment.

## Existing infrastructure reused

Next 16.3.4 / React 19.3.0 App Router, the localized catch-all page, `lib/routes.ts`
semantic routing/publication, typed `contentByLocale` / `secondaryContent`, shared
SEO and sitemap, SiteHeader/MobileNav/footer, homepage sections, PageHero,
EditorialSection, SectionHeader, AcuityEmbed and AcuityScheduler were reused.
There is no CMS, analytics provider/utility or existing FAQ accordion. Content
stays in the existing typed translation structure; native details/summary provides
accessible FAQ disclosure without a package.

## Routes, content and discovery

- `/en/online-classes` and `/es/clases-en-linea`: canonical bilingual pages.
- `/online-classes`: 308 redirect to the English canonical page, for sharing.
- Desktop/mobile navigation, footer and a concise homepage section link to the
  localized page. Navigation has no pre-existing active-route styling to duplicate.
- Expanded desktop links switch to the existing menu below 1280px to accommodate
  both languages without overflow. The original homepage section order is retained,
  with the online promotion inserted after the schedule section; images unchanged.
- Hero, value proposition, three steps, booking area, five FAQs and final booking
  CTA are present. Booking anchors focus the section. No invented schedule, price,
  capacity, cancellation terms, provider name or recording promise is published.
- Unique EN/ES titles and descriptions flow through existing canonical, reciprocal
  hreflang, OpenGraph and Twitter metadata. The sitemap now has 25 URLs. Existing
  Organization JSON-LD is retained; no invented Event/Product schema was added.

## Booking configuration and ownership

`NEXT_PUBLIC_ACUITY_ONLINE_CLASSES_URL` feeds
`bookingConfig['online-classes'].url` in `lib/acuity.ts`, using the existing strict
public URL validator. The general configuration is independent; an absent/invalid
online URL never falls back to the general scheduler. The default remains blank.

Online mode reuses AcuityEmbed, payment-only iframe permission, the official
embed.js script, localized direct-open recovery and Instagram fallback. Missing
configuration renders AcuityScheduler with the localized Coming Soon message;
no iframe or Acuity script loads on that page. Customer-facing copy is independent
of the eventual meeting provider.

For configured online mode, the iframe mounts after hydration and uses native
lazy loading. A fast test response exposed that an SSR iframe could finish before
React attached its load handler, leaving loading copy and missing the load event.
Hydration gating fixes that race only for online mode, with a server-rendered
standard booking link for JavaScript-disabled users. The 15-second slow-load
recovery timer starts when the online iframe approaches the viewport. No fixed
scrolling container constrains the frame; initial height is 800px and the official
script remains responsible for actual Acuity resizing. General mode retains its
existing SSR iframe behavior.

Acuity owns offerings, availability, capacity, prices, transactions, cancellation,
forms, confirmations/reminders and private joining instructions. The video
provider owns meetings. No API/backend, private meeting URL, recording, video,
account, payment, membership or entitlement system was introduced. Private virtual
appointments can use a later reviewed Acuity context; on-demand access remains a
separate future decision and is not implemented.

## Analytics boundary

No provider was present. `lib/analytics.ts` is a small provider-neutral dispatcher
for `wandering-luna:analytics` browser CustomEvents, without network requests,
cookies, persistence or a global data queue. It projects only fixed event name,
language, source and CTA location. The four requested events are emitted:

- `online_classes_page_view`
- `online_classes_home_cta_click`
- `online_classes_booking_cta_click`
- `online_classes_booking_loaded`

An approved analytics adapter still needs to subscribe to this boundary for
collection/reporting. No vendor integration is claimed. Iframe loaded means only
load notification, not scheduler availability, a booking or a payment; cross-origin
transaction outcomes are not observable here. Meeting/customer data is excluded.

## Verification

- Typecheck: PASS.
- Lint: PASS, zero warnings.
- Tests: PASS, 94 tests. Covers existing behavior plus route translation/404s,
  publication/unique metadata, independent configuration, invalid/private/video
  URL rejection, coming-soon/configured component selection, safe analytics fields,
  and online hydration/no-JS fallback/script behavior.
- Production build: PASS with public production canonical origin and both scheduler
  values blank. Existing font downloads used approved network access. No dependencies
  were changed; the existing Browserslist-data warning remains.
- Local production HTTP verification: PASS across all 25 public URLs, reciprocal
  SEO/sitemap, wrong-locale and unconfirmed-detail true 404s, hidden internal markers
  and optimized images. Share URL returns 308 to `/en/online-classes`.
- Chromium: both locales, coming-soon and configured fixture states at
  375/390/430/768/1024/1280/1440px. Touch emulation at mobile sizes; landscape
  orientation changes, no horizontal overflow, headings/FAQ, focus/keyboard,
  iframe permission/title, one script, event delivery, desktop/mobile navigation
  and homepage CTA passed. No page JavaScript/hydration errors observed.
- WebKit 26.4: EN/ES, both booking states at 390/1440px, orientation, keyboard
  and navigation checks passed. Browser testing tools were outside the project;
  no application dependency added. This is Safari-engine coverage, not a physical
  Safari device or actual Android Chrome acceptance claim.
- Slow iframe recovery, direct fallback, no-JS link and homepage CTA event passed.
  Screenshots were inspected; temporary artifacts are under
  `/private/tmp/wandering-luna-browser/online-*`.

Configured browser tests used an intercepted synthetic public scheduler URL and
script, not real online offerings. They prove website integration and failure
behavior, not Acuity's live resize, payment, capacity, provider integration, mobile
virtual keyboard or joining-instruction delivery. Physical iOS Safari/Android
Chrome and the actual configured scheduler still require acceptance. The known
favicon 404 is unrelated and unchanged.

Preview deployment: PASS / Ready, with Vercel build and lint gates passing.
URL: https://wandering-luna-i3f9pm1kd-eleanor-v1.vercel.app
Deployment: `dpl_G38DZNHKNG5mxhG6nHBEMVJvagy5`.
Source: `df1f97cc55c78224919054f22a750d40c6ab5a15`, uploaded from a clean git archive.
Both scheduler values are blank for this deployment, with
NEXT_PUBLIC_SITE_URL=https://wandering-luna.vercel.app. These are deployment-local
Preview values; no project-wide or Production environment was changed. Later
handoff changes affect documentation only.

Unauthenticated access returned HTTP 302 to Vercel SSO. Protected Preview browser
acceptance remains BLOCKED; no protection settings or access tokens were changed.
The owner can review EN/ES in their authorized Vercel session. Local browser
results are not a claim of completed Vercel runtime acceptance.

## Exact owner/admin setup and remaining gates

1. Clear the account readiness blockers from Stage 4.4: public scheduling was
   unavailable on the last read-only check. Confirm subscription, ownership,
   Wandering Luna identity, legacy cleanup, timezone and scheduler language.
2. Configure real online Group Classes in Acuity with approved duration, price,
   capacity, dates/recurrence and online location. Choose a stable online-only
   public entry point that includes future classes without website changes, such
   as an owner-confirmed online calendar. A single type link may omit new types.
   Do not substitute all classes if it mixes unrelated in-person services.
3. Select/configure the meeting provider operationally. Verify Acuity confirmation
   and reminders privately deliver the correct joining instructions, and review
   cancellation, payment policy/processor, intake/waiver and recording expectations.
   Do not supply private meeting links as website configuration.
4. Copy the official public online scheduler src. Validate with the existing parser
   before setting NEXT_PUBLIC_ACUITY_ONLINE_CLASSES_URL on Preview and rebuilding.
   The parser supports reviewed owner/ref/appointmentType/calendarID shapes, not
   arbitrary category/prefill parameters. Review any unsupported official shape
   before extending it. No real online selector has been supplied or invented.
5. Complete authenticated Vercel Preview and real-device acceptance: selection,
   timezone, scroll/resize, keyboard, no clipping, language boundary and direct
   recovery. Preserve Deployment Protection; no broad tokens/cookies are created.
6. Separately authorize an owner-approved test booking and, separately, any payment
   test. Verify Acuity records/capacity and private link delivery; clean up only as
   authorized. No transaction or Acuity admin mutation was performed in this work.
7. Configure an approved analytics collection adapter if reporting is required.
   Production configuration/promotion still requires separate explicit authorization.

Once the stable online catalog URL and Acuity delivery are configured, Nicole can
add/change/cancel classes within that catalog directly in Acuity. The site contains
no class records to maintain. Changing the catalog URL itself requires a rebuild.

The end-to-end live feature is not declared complete while these external gates
remain. The coming-soon experience is deliberate and ready to review.

## File inventory

- `.env.example`
- `README.md`
- `app/[locale]/[[...segments]]/page.tsx`
- `components/acuity-embed.tsx`
- `components/home/home-page.tsx`
- `components/home/online-classes.tsx`
- `components/mobile-nav.tsx`
- `components/online-classes-actions.tsx`
- `components/secondary/online-classes.tsx`
- `components/site-footer.tsx`
- `components/site-header.tsx`
- `docs/acuity-input-sheet.md`
- `docs/online-classes-report.md`
- `lib/acuity.ts`
- `lib/analytics.ts`
- `lib/content.ts`
- `lib/routes.ts`
- `lib/secondary-content.ts`
- `next.config.js`
- `scripts/verify-routes.mjs`
- `tests/acuity-embed.test.mjs`
- `tests/online-classes.test.mjs`
- `tests/routes.test.mjs`
- `tests/secondary.test.mjs`

Unrelated `.gitignore` changes were preserved and excluded from the implementation commit and deployment snapshot.
