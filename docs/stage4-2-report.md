# Stage 4.2 — real-account activation readiness

STAGE_4_2_STATUS: CODE_READY / ACCOUNT_ACTIVATION_BLOCKED

Audit date: 2026-09-15.

## Source authority

- STARTING_BRANCH: `feat/stage-4-1-embed-origin`
- STARTING_SHA: `9a48a1c78023ae453e6168425ec7b9f5c89d756b`
- WORK_BRANCH: `feat/stage-4-2-acuity-activation`
- FINAL_SHA: the commit containing this report; resolve with `git log -1 --format=%H -- docs/stage4-2-report.md`. The literal hash is recorded in the final handoff to avoid a self-referential commit hash.

Local HEAD and GitHub's source branch matched the exact authorized SHA, verified
with `git ls-remote`. The work branch was created directly from it. All requested
authority files were read completely before edits. The unrelated `.gitignore`
change was preserved and excluded from this work. AGENTS.md and CLAUDE.md were
preserved. No main substitution, dependency change, merge or deployment occurred.

## Account and activation status

The following observation is supplied by the owner from the real admin account
on 2026-09-15, not independently verified through an agent admin session:
account and admin/calendar access exist, the current calendar displays zero
appointments, and the account notice says the trial expired November 26, 2022
and subscription is required to continue using the scheduling page. Zero
appointments does not prove an empty appointment-type/class catalog.

| Field | Status |
| --- | --- |
| ACCOUNT_EXISTS | YES — owner-reported |
| ADMIN_ACCESS_AVAILABLE | YES — owner-reported |
| ACCOUNT_ACTIVE | NO / BLOCKED for public scheduling — expired trial |
| PLAN | BUSINESS_FACT_REQUIRED |
| ACCOUNT_OWNER_BILLING_CONFIRMATION | BUSINESS_FACT_REQUIRED |
| TIMEZONE | BUSINESS_FACT_REQUIRED — verify actual account setting with owner |
| SCHEDULER_LANGUAGE | BUSINESS_FACT_REQUIRED |
| PUBLIC_SCHEDULER_URL_STATUS | BLOCKED — exact public URL not supplied |
| OFFICIAL_EMBED_STATUS | BLOCKED — real account snippet not supplied; wrapper mechanism implemented |
| PUBLIC_ENTRY_POINT | BUSINESS_FACT_REQUIRED — General Scheduler versus All Classes unresolved |
| GROUP_CLASS_CONFIGURATION_STATUS | BUSINESS_FACT_REQUIRED — real offering inventory/settings missing |
| PAYMENT_PROCESSOR_STATUS | BUSINESS_FACT_REQUIRED — processor, Stripe connection and payment policy unknown |
| INTAKE_STATUS | BUSINESS_FACT_REQUIRED — intake, waiver and minor requirements unknown |
| REMINDER_STATUS | BUSINESS_FACT_REQUIRED — confirmation, reminder, SMS and cancellation messaging unknown |

The existing [input sheet](acuity-input-sheet.md) now records these observations
and every outstanding account, scheduler, offering, availability, payment, form
and communication input. No additional intake checklist was created.

## Existing implementation audit

CODE_CHANGED: NO. No application or test code correction was demonstrated as
necessary. Documentation alone changed. No tests were added because Stage 4.2
changes no runtime behavior.

- `lib/acuity.ts`: `NEXT_PUBLIC_ACUITY_SCHEDULER_URL` remains the sole scheduler
  configuration authority. `parseSchedulerUrl()` supports reviewed public HTTPS
  host/path shapes and owner, exact ref=embedded_csp, appointmentType and calendarID
  selectors. The official script URL and EN/ES copy are present.
- `components/acuity-embed.tsx`: iframe, official embed.js through next/script,
  payment-only permission, 100% width, initial 800px height, localized accessible
  title, direct-open link, Instagram recovery and distinct loading/loaded/error
  states are present. Official script provides the resize mechanism; live resize
  behavior is not yet accepted. An iframe load event does not establish scheduler
  availability or booking success.
- `components/acuity-scheduler.tsx`: intentional fallback remains available.
- `SchedulePage`: only a validated scheduler URL selects AcuityEmbed. Otherwise
  the existing fallback renders. The iframe remains on Schedule/Horario; service
  and location discovery continue through the central localized booking surface.
- Stage 4.1 production-origin enforcement and all routing/publication authorities
  remain unchanged. No new event or detail URLs were introduced.

Real-account URL compatibility remains unverified until the exact snippet is
supplied. Extract only its public iframe src and review host/path/query against
the existing parser. Extend only for a demonstrated legitimate unsupported shape,
with a regression test for that public shape. Do not invent selectors, choose
All Classes from marketing assumptions, or encode client-prefill data.

No API, custom scheduler, database, auth, payment backend, Stripe SDK, replicated
booking state or credentials were introduced. Acuity remains system of record.

## Validation

| Gate | Result |
| --- | --- |
| TYPECHECK | PASS — npm run typecheck |
| LINT | PASS — npm run lint, zero warnings |
| TEST | PASS — complete existing suite, 71/71 |
| BUILD | PASS — local production-mode build, Next 16.3.4 / Node 22.22.2 |
| HTTP routing / SEO / images | PASS — existing verify:routes against local production server |

Build used process-local `VERCEL_ENV=production`,
`NEXT_PUBLIC_SITE_URL=https://wandering-luna.vercel.app` and an empty
`NEXT_PUBLIC_ACUITY_SCHEDULER_URL`. No environment file or Vercel environment
was changed. Initial restricted build failed to resolve Google Fonts; the
approved network-enabled retry passed. Loopback server access likewise required
approved sandbox escalation. Build emitted an outdated Browserslist-data notice;
dependencies were not changed for this documentation-only audit.

Additional one-off controlled renders exercised actual SchedulePage,
AcuityEmbed and AcuityScheduler for EN/ES with missing and synthetic reviewed
public URLs. Editorial surroundings were stubbed, React hooks fixed to loaded,
and next/script captured without loading the network script. Checks passed for
fallback/no iframe, configured iframe source, official script/strategy, payment
permission, width/height, matching direct link and absent loading/error text in
loaded state. Synthetic IDs were test-only and never configured or sent to Acuity.
An additional malformed owner/calendarID/appointmentType matrix passed.

Existing tests cover loading/recovery states, private URL rejection, public
selectors and production-origin enforcement. HTTP checks passed for both schedule
fallbacks, all 23 public URLs, document languages, canonical/hreflang/sitemap,
browser/crawler true 404s including unconfirmed event/detail routes, hidden
internal markers and image delivery. These are local checks, not Vercel Preview
acceptance or proof of real Acuity selection, resizing, capacity or transaction
success. No new browser/device acceptance was performed in this stage.

## External gates and exact next actions

- ACUITY_ACCOUNT_REACTIVATION_BLOCKED: YES — owner must reactivate subscription
  and confirm public scheduling is active; code cannot bypass the expired trial.
- ACUITY_PUBLIC_URL_BLOCKED: YES — owner must supply the exact General Scheduling
  Page URL and official account-generated Embed Scheduler snippet.
- ACUITY_LIVE_BOOKING_TEST_BLOCKED: YES — real account inputs, timezone/language,
  actual offerings, availability and operating policies must be confirmed first.
- PAYMENT_ACCEPTANCE_BLOCKED: YES — processor connection, booking payment policy,
  applicable domain/wallet settings and separately authorized transaction testing
  are outstanding; no payment or refund was performed.
- VERCEL_PREVIEW_ACCEPTANCE_STATUS: BLOCKED / NOT RUN for Stage 4.2. No new Preview
  deployment was created for this documentation-only change. Earlier Stage 4
  reported Deployment Protection; current authorized Preview access remains
  unverified. Local checks do not satisfy this gate.
- PRODUCTION_PROMOTION_STATUS: NOT AUTHORIZED / NOT PERFORMED.

1. Owner/admin reactivates the account and completes the existing input sheet,
   including plan and ownership/billing confirmation without sensitive details.
2. Owner/admin supplies public URL/snippet, confirms the real offering inventory,
   selects General Scheduler or All Classes with a reason, and confirms timezone,
   language, availability, payment, forms and communications. Keep the scheduler
   environment value blank while blocked; URL validation cannot detect an inactive
   subscription.
3. Engineering reviews the supplied public src, making only demonstrated parser
   corrections if needed, then configures and rebuilds an accessible Vercel
   Preview. Preserve the production canonical origin on Preview.
4. Owner/admin and engineering validate EN/ES mobile/desktop iframe selection,
   resize/scroll, direct recovery, confirmation receipt, admin booking record,
   capacity, reminders and cancellation/rescheduling. Clean up test records in
   Acuity without placing private data in the repository.
5. After payment policy and processor settings are confirmed, obtain explicit
   authorization for any real payment/refund test and verify applicable wallets
   on eligible devices. No successful payment claim precedes that acceptance.
6. Before a separately authorized Production promotion, verify Production
   `NEXT_PUBLIC_SITE_URL=https://wandering-luna.vercel.app`. The prior report's
   deployed localhost canonical issue was not rechecked or changed in Stage 4.2.

NEXT_CODE_ACTION: wait for real public inputs, then review and configure Preview;
no speculative runtime implementation is required now.

## Files changed

- `docs/acuity-input-sheet.md`: account observation and complete missing-input contract.
- `docs/acuity-operating-model.md`: current account-state addendum; historical recommendations distinguished from facts.
- `README.md`: corrected obsolete no-iframe statement and linked current activation status.
- `docs/stage4-2-report.md`: this audit and operational handoff.

PRODUCTION_PROMOTED: NO.
