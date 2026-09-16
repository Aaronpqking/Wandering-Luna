# Wandering Luna

A bilingual foundation for Wandering Luna's yoga, ritual, gatherings and retreat presence in Eastern Puerto Rico. The approved homepage design, section order and supplied photography are preserved. All primary V1 destinations now have deliberate bilingual content: Schedule, Locations and four location details, Gatherings, Retreats, About and Contact.

## Stack and development

Node.js 22, Next.js 16.3.4 App Router, React / React DOM 19.3.0, TypeScript 5.9, Tailwind CSS 3.4 and Lucide icons. ESLint uses Next's flat configuration. There is no shadcn/Radix starter component library in the live application.

```sh
npm install
npm run dev
npm run typecheck
npm run lint
npm test
npm run build
npm start
# In another terminal, with the production server running:
npm run verify:routes
```

`npm run build` uses Next 16's supported Webpack compiler because Turbopack's CSS worker could not bind its IPC port in the remediation environment. It runs lint first via `prebuild`; lint errors or warnings stop the build. Next 16 does not run ESLint itself. `typecheck` generates Next route types before running TypeScript, including on a fresh checkout. Tests use Node's built-in runner and TypeScript stripping; no test framework dependency is needed. Use Node 22.18 or later in the 22.x line for the validation scripts.

## V1 architecture and routing

`lib/content.ts` owns homepage and navigation copy; `lib/secondary-content.ts` owns typed EN/ES secondary pages, optional venue details, CTAs and unique SEO content. `lib/routes.ts` is the authority for route translation, allowed routes, static generation, the language switcher and publication status. The sitemap contains 25 URLs: the neutral entry and all 12 valid destinations in each language. All current V1 pages are indexable, including Contact because it contains inquiry guidance and meaningful navigation as well as the confirmed Instagram channel. No dynamic event or retreat detail routes are published. `lib/seo.tsx` uses the same authority for canonical URLs, en/es/x-default alternates, OpenGraph, Twitter and Organization JSON-LD.

| English | Spanish |
| --- | --- |
| `/en` | `/es` |
| `/en/schedule` | `/es/horario` |
| `/en/online-classes` | `/es/clases-en-linea` |
| `/en/gatherings` | `/es/encuentros` |
| `/en/retreats` | `/es/retiros` |
| `/en/about` | `/es/acerca` |
| `/en/contact` | `/es/contacto` |
| `/en/locations` | `/es/lugares` |

Location detail routes append one of `luquillo`, `palmas-del-mar`, `rio-grande`, or `naguabo` to the localized location index. Only these four location slugs render. Unknown paths, wrong-language aliases, extra segments, and all unconfirmed event/gathering/retreat detail slugs return HTTP 404.

`/` remains a neutral English/Español chooser without browser-language redirection. `app/(entry)/layout.tsx` and `app/[locale]/layout.tsx` are separate root layouts. The latter awaits route params and renders the document language on the server. Crossing root layouts performs a full page navigation, as Next documents. There is no client-side mutation of `html.lang`.

## Acuity boundary and non-goals

`components/acuity-scheduler.tsx` provides the intentional unconfigured fallback and Instagram inquiry link. Schedule/Horario use `components/acuity-embed.tsx` only when the public scheduler URL validates: the official iframe and resizing script, payment permission, localized wrapper and direct-open recovery are already implemented. Acuity owns availability, bookings and transactions; no Acuity API, credentials or fake schedule is included. The original homepage presentation is retained.

V1 excludes Supabase, a database, authentication, custom admin, custom booking logic, Stripe integration, Acuity/ATH APIs, CMS and new business features. Exact venue details must be confirmed before filling the optional location fields. Event/retreat details and the later content slices remain out of scope.

## Vercel deployment and environment

Deploy to **Vercel**, using its Next.js preset, Node 22 and the build command **`npm run build`** so the lint gate runs. No `vercel.json` is needed. Netlify configuration and dependencies have been removed.

Copy `.env.example` to `.env.local` for local configuration:

| Variable | Purpose | Default |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Confirmed absolute HTTP(S) origin, without path, query, credentials or fragment | `http://localhost:3000` |
| `TEST_BASE_URL` | Optional address of the server used by `verify:routes` | `http://localhost:3000` |

`lib/site-config.ts` is the only site-origin and social-URL authority. **Required for production:** set `NEXT_PUBLIC_SITE_URL` in both the appropriate Vercel production and preview environment scopes **before building** and rebuild after changes. Its localhost fallback is for development; it is not a production business fact. Use the same site URL when running validation against a configured build. Instagram is the confirmed `@wandering_luna_` handle. The homepage lazily embeds the supplied public post `DX4RTARjoxj`, with an always-visible direct post link if Instagram is blocked or unavailable. The embed is served by Instagram and may use its cookies. This is a featured post, not an automatically updating feed; adding a full feed requires account-authorized integration or a supplied feed-widget embed. No Instagram access tokens, scraper, or new package was added.

The homepage uses eight real Wandering Luna photographs selected from the 23 uploaded assets. All served images in `public/photos/` are genuine WebP files; stock sources were removed. The original-resolution WebP collection is in `assets/wandering-luna-webp/`, and [photo sources](docs/photo-sources.json) maps each section to its upload. Next/Vercel generates responsive delivery at quality 85; the hero is preloaded and other images load lazily. Bilingual alt text lives in `lib/image-alt.ts`. Image containers retain their aspect ratios, with crop positions adjusted for the uploaded portraits.

## BUSINESS_FACT_REQUIRED

These markers are internal documentation/comments and must never appear in public copy:

- Confirm the owned production domain and configure `NEXT_PUBLIC_SITE_URL` before launch.
- Confirm exact venues, addresses, access instructions, environmental features and operational details for all four locations.
- Confirm class schedules, availability, event/retreat slugs, dates, prices and booking details before adding data or connecting Acuity.
- Confirm which offerings accept ATH Móvil before extending the preserved payment note.
- Instagram is the confirmed contact channel. Add email, phone or WhatsApp only after confirmation in `lib/site-config.ts`; absent channels render nothing. Confirm Nicole’s personal story, training, certifications and teaching history before extending the About page. No credentials are currently claimed.
- Confirm any legal business name, telephone or opening hours before publication; these are not present in structured data.

The homepage marketing intent is preserved. Unconfirmed venue-specific claims were replaced with conservative location copy.

## Validation and maintenance notes

See [the baseline](docs/remediation-baseline.json) for the original dependency versions and pre-install check failures, and [the remediation report](docs/remediation-report.md) for final results and file/dependency inventories. The HTTP validation script checks every supported route, document language, language-switch links, reciprocal SEO alternates, 404 status for browsers and crawlers, sitemap/robots and actual optimized image responses.

ESLint 9.39.5 is deprecated upstream but remains compatible with the ESLint peer ranges of Next 16.3.4's bundled import, React and accessibility plugins. Reassess ESLint 10 when those plugins support it; do not force incompatible peers. The Tailwind 3 toolchain also brings deprecated `glob` 10.5.0; the final npm audit reports zero known vulnerabilities. Google fonts retain the original `next/font/google` setup and require network access during a clean build.

Migration references: [Next 16 upgrade guide](https://nextjs.org/docs/app/guides/upgrading/version-16), [root layouts](https://nextjs.org/docs/app/api-reference/file-conventions/layout), [image component](https://nextjs.org/docs/app/api-reference/components/image).

[![Open in Bolt](https://bolt.new/static/open-in-bolt.svg)](https://bolt.new/~/sb1-cprkazts)

Stage 3A acceptance details: [report](docs/stage3a-report.md). Preview runtime validation requires authorized access when Vercel Deployment Protection is enabled.

Stage 3B extends the same editorial components without dependency changes. Gatherings and Retreats describe the approach with honest future-announcement states, not invented records. See [Stage 3B report](docs/stage3b-report.md) for source override and acceptance results.

### Acuity booking boundary

See [the Acuity operating model](docs/acuity-operating-model.md) for account setup,
confirmed versus recommended decisions, activation inputs and acceptance.
Set `NEXT_PUBLIC_ACUITY_SCHEDULER_URL` to the reviewed official iframe src. Customer
activation requires an active, configured account; Stage 4.3 explicitly permits
the real src on local and branch-specific Preview for wrapper validation. Missing
or invalid values preserve the booking-not-connected state. The scheduler lives
on EN Schedule / ES Horario; homepage and location CTAs lead there. No Acuity API
or payment backend is included.

Configure Preview and Production scopes deliberately and redeploy after public
environment changes. `NEXT_PUBLIC_SITE_URL` must be the production origin even
for preview SEO. On September 10, 2026 the active public site
`https://wandering-luna.vercel.app/en` still emitted a localhost canonical;
correct that environment value before production acceptance. No production
configuration was changed during Stage 4.


Stage 4.1 rejects missing, non-HTTPS or loopback `NEXT_PUBLIC_SITE_URL` in
Vercel Production builds. Local builds retain localhost fallback. Set Production
`NEXT_PUBLIC_SITE_URL=https://wandering-luna.vercel.app`; Preview normally uses
the same canonical authority. Update the environment when the owned domain
changes. Use [the Acuity input sheet](docs/acuity-input-sheet.md) before activation.

Stage 4.2 records the owner's September 15, 2026 account observation: admin
access is available, but the trial expired November 26, 2022 and public scheduling
is blocked. Keep Production's scheduler unconfigured until reactivation and
operating settings are confirmed. See [the Stage 4.2 report](docs/stage4-2-report.md).

Stage 4.3 confirms the branded public link `https://wandering-luna-schedule.as.me/`
and iframe src `https://app.acuityscheduling.com/schedule.php?owner=27665077&ref=embedded_csp`.
The existing parser and wrapper support both without application changes. Use the
exact iframe src for the authorized Preview; the direct-open recovery link retains
the same URL. The expired trial and legacy account configuration remain external
transaction blockers. See [the current operating model](docs/acuity-operating-model.md)
and [Stage 4.3 acceptance report](docs/stage4-3-report.md).


### Live online classes

Online Classes is a bilingual editorial offering at `/en/online-classes` and
`/es/clases-en-linea`; `/online-classes` redirects to the English canonical page.
Navigation, a homepage section and the footer lead to it. See
[implementation and activation handoff](docs/online-classes-report.md).

`NEXT_PUBLIC_ACUITY_ONLINE_CLASSES_URL` is the single online-booking configuration
point in `lib/acuity.ts` (`bookingConfig['online-classes']`). Set it only to the
owner-reviewed public online-only Acuity scheduler src. Leave it blank until
online offerings, payment policy and private joining-instruction delivery are
ready. Invalid/missing values show Coming Soon, with no iframe or Acuity script;
the general scheduler value is never used as a substitute. Rebuild after changing
public variables. Changing classes within the selected Acuity catalog then needs
no website content edits or redeploys.

The existing AcuityEmbed handles online context, localized titles, native lazy
loading and direct recovery. Online frames mount after hydration to observe fast
loads; a server-rendered direct link works without JavaScript. Acuity owns the
catalog, transactions and meeting-link delivery; meeting/video URLs never belong
in this variable or public website content. No provider or live classes are assumed.

No analytics vendor is currently installed. `lib/analytics.ts` dispatches
`wandering-luna:analytics` CustomEvents with event name, language, fixed source and
CTA location only. Connect an approved analytics adapter to that event boundary
when collection is authorized/configured. Nothing is transmitted or persisted by
this utility. `online_classes_booking_loaded` means iframe load, not booking
success, availability or payment. No cross-origin transaction telemetry is claimed.
