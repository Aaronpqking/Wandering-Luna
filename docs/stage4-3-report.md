# Stage 4.3 — real Acuity embed and Preview activation

STAGE_4_3_STATUS: CODE_READY / OFFICIAL_EMBED_VALIDATED / PREVIEW_DEPLOYED /
PREVIEW_BROWSER_ACCEPTANCE_BLOCKED / ACUITY_ACCOUNT_ACTIVATION_BLOCKED.

## Source and scope

- STARTING_BRANCH: `feat/stage-4-2-acuity-activation`
- STARTING_SHA: `fbc88bdacf73619bbbeae66a5d2010ac545c5f9d`
- WORK_BRANCH: `feat/stage-4-3-acuity-preview`
- FINAL_SHA: commit containing this report, resolved by `git log -1 --format=%H -- docs/stage4-3-report.md`; literal hash is in the final handoff.
- PREVIEW_SOURCE_SHA: `bcb0eaa5970eecb47628b46ed344736bc53a7309`

Local HEAD and the GitHub source branch matched the exact authorized starting
SHA. All requested files were read. The unrelated `.gitignore` edit is preserved
and excluded from commits/deployment. Instruction files, Next 16.3.4, application
code, dependencies, routing and publication authorities remain unchanged.
The Preview was deployed from a clean git archive of PREVIEW_SOURCE_SHA; later
handoff changes are documentation and environment-example comments only.

## Public embed authority

- OFFICIAL_DOC_REVIEWED: YES — [Acuity installation guide](https://help.acuityscheduling.com/hc/en-us/articles/16676884389133-Adding-Acuity-Scheduling-to-your-website), reviewed September 15, 2026.
- BRANDED_PUBLIC_URL: `https://wandering-luna-schedule.as.me/`
- IFRAME_SRC: `https://app.acuityscheduling.com/schedule.php?owner=27665077&ref=embedded_csp`
- OWNER_ID: `27665077` — public identifier, not a credential.
- PARSER_ACCEPTANCE: PASS — both exact URLs accepted unchanged before modifications.
- IFRAME_CONFORMANCE: PASS — 100% width, initial 800px height, frameBorder=0, allow="payment", localized accessible title and direct recovery.
- EMBED_SCRIPT_CONFORMANCE: PASS locally — official `https://embed.acuityscheduling.com/js/embed.js`, HTTP 200, included exactly once through next/script.
- CODE_CHANGE_REQUIRED: NO — no application-code correction or refactor required.

The guide distinguishes embedded scheduler, booking button and booking bar, and
allows default or specialized schedulers selected from Direct Links & Embedding.
V1 uses only the embedded scheduler; no button/bar JS or CSS was added. Existing
reviewed appointmentType/calendarID support remains available without invented
IDs or catalog data. Default scheduler is the supplied Preview entry point;
the final General Scheduler versus All Classes choice awaits real account cleanup.

The exact generated iframe src is the environment authority. The branded URL is
a separate public direct-entry link. The wrapper's recovery link continues to
match the iframe src, avoiding divergent booking state. The account snippet is
recorded in the input sheet, not injected as raw HTML. Website EN/ES copy does not
translate Acuity's own UI; its current inactive-account notice is English in both.

## Tests and local acceptance

| Check | Result |
| --- | --- |
| TYPECHECK | PASS — npm run typecheck |
| LINT | PASS — npm run lint, zero warnings |
| TEST | PASS — 75/75, complete suite |
| BUILD | PASS — npm run build, real scheduler URL, Preview environment and expected canonical origin |
| LOCAL_EN | PASS for wrapper and real inactive-account iframe |
| LOCAL_ES | PASS for wrapper and real inactive-account iframe |
| MOBILE | PASS locally at 375/390/430px, both locales; desktop 1440px also passed |
| HTTP routes / SEO / images | PASS — existing verify:routes against configured local production server |

Four added tests cover exact public account URLs, rejected non-selected refs and
malformed owners, and EN/ES real-URL iframe attributes plus one official script.
Existing private-prefill/form/coupon/certificate/credential/admin/domain rejection,
loaded-state and production-origin tests remain intact.

Local Chromium exercised the real network iframe and official script, without
interception, across eight locale/width combinations. The configured iframe
replaced the placeholder, payment permission and direct link were intact, titles
and surrounding copy were localized, and the page had no horizontal overflow.
No page JavaScript or hydration errors occurred. One initial `/favicon.ico` 404
was logged as a missing asset; no application runtime failure was observed.
This stage did not change unrelated favicon behavior.

Mobile menu EN-to-ES navigation, document scrolling and opening the real recovery
link in a new tab also passed. One iframe and one embed script remained after
navigation. At 390px the iframe document was 350px wide without horizontal
overflow; the inactive page reported an 860px scroll height within its 800px
viewport. Screenshots confirmed readable wrapper copy and account notice, but
this does not accept active booking-step sizing. Temporary browser evidence is
under `/private/tmp/wandering-luna-browser/stage43-*`; no cookies or credentials
were saved there or in the repository.

The real iframe redirected to Acuity's public inactive-account page and displayed
"Scheduling is currently unavailable". Both supplied public entry points show
bookings paused. No transaction or admin control was exercised. The inactive
page retained the 800px iframe height; active scheduler resize across booking
steps cannot be accepted until account reactivation. The script being present
and iframe onLoad firing are not proof of transactional readiness.

Local HTTP checks passed all 23 public URLs, EN/ES schedule dispatch, document
language, canonical/hreflang/sitemap, browser and crawler true 404s including
unconfirmed event/detail URLs, and optimized images. No new indexable URL exists.
The build used process-local values; no `.env.local` was committed or needed.

## Vercel Preview

- VERCEL_PREVIEW: READY / deployed to existing `eleanor-v1/wandering-luna`.
- URL: https://wandering-luna-bknvz2c08-eleanor-v1.vercel.app
- DEPLOYMENT_ID: `dpl_aYAR1PMEoMVS5c8xVFHbAYPgoD2r`
- TARGET: `preview`, verified with Vercel inspect.
- VERCEL_PREVIEW_CONFIGURATION_BLOCKED: NO.
- PREVIEW_BROWSER_ACCEPTANCE: BLOCKED by Vercel SSO / Deployment Protection.
- WEBSITE_EMBED_ACCEPTANCE: local wrapper PASS; full Vercel runtime acceptance BLOCKED.
- ACUITY_TRANSACTION_ACCEPTANCE: BLOCKED / NOT ATTEMPTED.

Authorized CLI access was available. Both variables were added specifically to
Preview for `feat/stage-4-3-acuity-preview`, and their branch scope was verified.
The same public values were supplied explicitly for the deployment build/runtime:

```dotenv
NEXT_PUBLIC_ACUITY_SCHEDULER_URL=https://app.acuityscheduling.com/schedule.php?owner=27665077&ref=embedded_csp
NEXT_PUBLIC_SITE_URL=https://wandering-luna.vercel.app
```

Vercel initially rejected branch-scoped variables because the new branch had not
yet been pushed. After publishing the tested branch, both saves succeeded.
The Preview build passed, including the existing lint gate. The Vercel project
reports Node 24.x as its setting; package engines remain 22.x and local validation
used Node 22.22.2. No project-wide Node setting was changed.

Unauthenticated Preview access returned HTTP 302 to Vercel SSO. A read-only
project check found no existing automation access token. Vercel CLI's automatic
curl helper can create a project-wide protection token, so that path was not
used: it would modify project protection beyond this branch's configuration.
No tokens were generated, protection settings weakened, browser cookies imported,
or credentials committed. An owner-authorized authenticated Preview session is
still required for desktop and 375/390/430px acceptance and remote SEO/routes.

## External account gates

- ACUITY_ACCOUNT_ACTIVE: NO / public scheduling unavailable.
- ACUITY_ACCOUNT_REACTIVATION_BLOCKED: YES.
- LEGACY_ACCOUNT_DATA_PRESENT: YES — owner-reported legacy business branding,
  unrelated appointment/provider/price and Central Time in scheduling preview.
  The public inactive page hides the catalog, so those settings were not
  independently inspected by engineering.
- ACUITY_CONFIGURATION_READY: NO.

The account/admin access and public custom URL exist. Owner reports trial
expiration on 2022-11-26; the live public page independently confirms scheduling
is paused. Real Wandering Luna classes, calendar assignments, timezone/language,
payment policy/processor, forms/waivers and notifications remain owner decisions.
Legacy account records were not copied into website application content.

No subscription purchase/reactivation, business rename, calendar/class/price
edit, payment/Stripe configuration, timezone change, communication edit, booking,
appointment deletion or client-record access occurred. No Acuity API, proxy,
database, custom auth/scheduler/payment backend or duplicate business state was added.

## Next actions

1. Owner/admin separately reactivates Acuity and reviews legacy business/catalog/
   provider configuration. Confirm actual Wandering Luna offerings and all
   remaining fields in the existing input sheet, including timezone and language.
2. Owner provides an approved authenticated Preview access path or validates the
   deployed EN/ES wrapper in their signed-in Vercel session. Keep protection intact.
3. After account readiness, engineering repeats Preview mobile/desktop navigation,
   scrolling, unclipped controls, actual scheduler resize, direct recovery,
   script deduplication, language boundary and SEO/routes. Obtain separate
   authorization before any real booking/payment/admin-state acceptance work.
4. Production environment or deployment changes require explicit authorization.
   No production-origin setting was modified during this stage.

NEXT_CODE_ACTION: no application change currently required; finish protected
Preview acceptance and repeat real scheduler acceptance after admin readiness.

## Files changed

- `tests/acuity.test.mjs`
- `tests/acuity-embed.test.mjs`
- `docs/acuity-input-sheet.md`
- `docs/acuity-operating-model.md`
- `docs/stage4-3-report.md`
- `README.md`
- `.env.example` — comments only; default scheduler remains blank.

PRODUCTION_PROMOTED: NO.
