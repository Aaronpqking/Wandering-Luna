# Stage 4.4 — account readiness gate

STAGE_4_4_STATUS: ACCOUNT_READINESS_BLOCKED

## Source authority

- STARTING_BRANCH: `feat/stage-4-3-acuity-preview`
- STARTING_SHA: `febeb962026e021ac90f1ac566a32e501756fe11`
- WORK_BRANCH: `feat/stage-4-4-acuity-live-acceptance`
- FINAL_SHA: the commit containing this report; resolve using `git log -1 --format=%H -- docs/stage4-4-report.md`. The literal hash appears in the final handoff.

Git status was inspected first. Local HEAD and GitHub's authorized source branch
matched exactly. The requested branch was created from that SHA. All requested
authority files were read completely. The unrelated `.gitignore` change is
preserved and excluded; generated instructions remain unchanged.

## Readiness evidence

Fresh read-only Chromium requests, without an authenticated Acuity session:

| Public entry point | Checked at (UTC) | Result |
| --- | --- | --- |
| https://wandering-luna-schedule.as.me/ | 2026-09-16 03:41:04 | HTTP 200; scheduling unavailable, bookings paused |
| https://app.acuityscheduling.com/schedule.php?owner=27665077&ref=embedded_csp | 2026-09-16 03:41:05 | HTTP 200; scheduling unavailable, bookings paused |

Both rendered "Scheduling is currently unavailable". The local date was
September 15, 23:41 America/New_York. HTTP success only establishes delivery of
the inactive-account page; it does not establish active scheduling. The initial
web-reader attempt could not retrieve these URLs, so the observed evidence above
comes from the actual browser. No booking, form, admin control or payment was
submitted, and no browser cookies were imported or saved.

The user explicitly requires stopping active-booking acceptance when scheduling
is unavailable. That gate failed. Local active offering/date/session selection,
live resize testing and new Preview acceptance were therefore not started. The
prior expired-trial notice is owner-reported historical evidence; current billing
and subscription state were not independently inspected in admin.

## Account status

| Field | Status |
| --- | --- |
| ACCOUNT_ACTIVE | NO for public scheduling; subscription reactivation not verified |
| PUBLIC_SCHEDULER_ACTIVE | NO — both public entry points unavailable |
| BUSINESS_IDENTITY_VERIFIED | NO — owner approval and active public identity not established |
| ACCOUNT_OWNERSHIP | BUSINESS_FACT_REQUIRED |
| TIMEZONE | BUSINESS_FACT_REQUIRED — expected America/Puerto_Rico; earlier Central Time observation unresolved |
| SCHEDULER_LANGUAGE | BUSINESS_FACT_REQUIRED — unavailable notice is English, not proof of the active scheduler's setting |
| LEGACY_PUBLIC_DATA | Clearance UNVERIFIED; prior legacy branding/offering/provider reported by owner |
| REAL_CLASS_CATALOG | BUSINESS_FACT_REQUIRED — names, durations, prices, capacity, recurrence, locations and calendar assignments |
| GROUP_CLASSES | BUSINESS_FACT_REQUIRED — unavailable catalog cannot be assessed |
| PAYMENT_CONFIGURATION | BUSINESS_FACT_REQUIRED — processor and full/deposit/no-payment policy unconfirmed |
| FORMS_WAIVER | BUSINESS_FACT_REQUIRED — questions, waiver/terms and minor requirements unconfirmed |
| REMINDERS | BUSINESS_FACT_REQUIRED — confirmation, reminders, cancellation/reschedule policy and SMS status unconfirmed |

The public unavailable page cannot prove either that stale records remain public
or that they have been cleared. No offering IDs, calendar IDs, business facts or
operating defaults were invented. The existing input sheet remains the authority
for missing owner inputs.

## Source regression gate

- PARSER_ACCEPTANCE: PASS — exact official iframe src and branded URL accepted unchanged by the existing regression tests.
- CODE_CHANGE_REQUIRED: NO — no observed active-scheduler incompatibility; no application or test code changed.
- TYPECHECK: PASS — `npm run typecheck`.
- LINT: PASS — `npm run lint`, zero warnings.
- TEST: PASS — `npm test`, all 75 tests passed.
- BUILD: PASS — `npm run build`, local optimized production build with Next 16.3.4 and Node 22.22.2.

Build configuration was process-local only:

```dotenv
NEXT_PUBLIC_ACUITY_SCHEDULER_URL=https://app.acuityscheduling.com/schedule.php?owner=27665077&ref=embedded_csp
NEXT_PUBLIC_SITE_URL=https://wandering-luna.vercel.app
VERCEL_ENV=preview
```

No `.env.local`, dependencies, route/SEO/publication configuration or application
business logic changed. Existing tests retain URL rejection, iframe/script/payment
conformance, EN/ES loaded-state behavior and production-origin enforcement.
These regression results are not active-scheduler acceptance. No tests were added
for this documentation-only readiness finding.

## Acceptance and deployment classification

- LOCAL_EN: BLOCKED — active scheduler acceptance not started.
- LOCAL_ES: BLOCKED — active scheduler acceptance not started.
- MOBILE: BLOCKED — requested active 375/390/430/768px checks deferred.
- DESKTOP: BLOCKED — active 1440px checks deferred.
- VERCEL_PREVIEW: Stage 4.4 deployment deferred at failed account gate; existing Stage 4.3 Preview and branch-specific variables left intact.
- PREVIEW_BROWSER_ACCEPTANCE: NOT RUN in Stage 4.4. Stage 4.3 reported Vercel SSO protection; no new authenticated session supplied.
- WEBSITE_EMBED_ACCEPTANCE: Stage 4.3 local inactive-page wrapper passed; Stage 4.4 active local/Preview acceptance BLOCKED, not inherited as PASS.
- BOOKING_TRANSACTION_TEST: NOT_AUTHORIZED / NOT_ATTEMPTED.
- PAYMENT_ACCEPTANCE: NOT_AUTHORIZED / NOT_ATTEMPTED.
- TARGETED_BOOKING_REQUIRED: UNDETERMINED — cannot assess live central catalog; no targeted-link recommendation or implementation justified yet.
- PRODUCTION_READY: NO.
- PRODUCTION_PROMOTED: NO.

Prior Preview for reference only:
https://wandering-luna-bknvz2c08-eleanor-v1.vercel.app.
It was not redeployed or treated as new acceptance evidence. No Vercel settings,
Production variables, Deployment Protection, access tokens or Acuity account data
were changed. The Stage 4.4 branch is committed locally; no explicit push or
deployment is performed after the failed gate.

## Blockers and next actions

1. Public scheduling remains unavailable. Owner/admin must confirm subscription
   reactivation and an active public scheduling UI on both supplied entry points.
2. Owner/admin must confirm ownership, Wandering Luna identity, legacy cleanup,
   timezone/language, real catalog, booking/payment policy, intake/waivers and
   communications using the existing input sheet. Engineering does not perform
   those account mutations in this task.
3. Active local and protected Vercel Preview acceptance remain outstanding.
   An owner-authorized authenticated browser session is required when protection
   prevents access; do not disable protection, generate broad tokens or import
   browser cookies. Booking and payment permissions remain separate gates.

NEXT_ADMIN_ACTION: reactivate/normalize the Acuity account and return confirmed
non-secret operating facts. Do not send credentials, client records or payment data.

NEXT_CODE_ACTION: recheck both public URLs after readiness confirmation. Then
run the active non-transactional local matrix at 375/390/430/768/1440px, publish
and deploy the Stage 4.4 Preview with the same two public variables scoped to
this branch, and repeat Preview tests at 375/390/430/1440px. Verify selection,
scroll/resize/clipping, language boundary, iframe/script counts, recovery,
navigation, runtime errors, SEO and true 404s. Change code only for a reproducible
website integration defect, recording observed failure, cause, minimal fix and
regression test. Do not implement targeted links without separate authorization.

## Owner booking test sequence — prepared, not executed

1. First clear account-readiness and Preview acceptance gates. Owner chooses the
   real test class/session and approves a test identity/contact channel. Confirm
   the intended timezone, venue, duration, price and initial remaining capacity.
2. Explicitly authorize creating that test appointment and state whether
   rescheduling, cancellation and cleanup are also authorized. No fabricated
   third-party identity or private test details belong in the repository.
3. From the authorized Preview's Schedule/Horario page, select the approved
   offering, date and session. Review the displayed policy and required forms.
4. If payment is required, stop before payment unless separate payment approval
   exists. Booking authorization alone does not authorize a charge or changing
   the payment rule.
5. Once authorized, submit only the approved test information and reservation.
   Verify confirmation receipt and have the admin verify the Acuity appointment/
   attendee record, class/session details and capacity change if relevant.
6. Verify reminder configuration/delivery at its configured time. Exercise
   reschedule/cancel only within the explicit scope; verify communications,
   record changes and capacity restoration as applicable.
7. Owner/admin removes or cancels the test appointment and associated test data
   using the approved cleanup procedure. Record only non-secret pass/fail results.
8. Payment acceptance, if later separately authorized, uses an approved real
   low-value transaction. Verify processor result and Acuity payment state,
   eligible-device wallets if relevant, and refund/cancel only as instructed.
   Record any unavoidable processor fees; never use fake live card data.

## Files changed

- `docs/acuity-input-sheet.md`: fresh failed gate and explicit outstanding identity/cleanup/catalog confirmations.
- `docs/acuity-operating-model.md`: current gate, stop decision and separate transaction authorizations.
- `docs/stage4-4-report.md`: readiness evidence, regression results and operational handoff.

No application, test, environment, dependency or instruction file changed.
