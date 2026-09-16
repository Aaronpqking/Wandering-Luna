# Acuity activation input sheet

Owner/admin: complete each BUSINESS_FACT_REQUIRED field. The observations below
come from the owner's account inspection reported on 2026-09-15; they are not an
independent live-account verification by the engineering agent. Send only
non-secret configuration facts and public scheduling links/snippets, never
passwords, API keys, session cookies, admin URLs, payment details or client records.

## Confirmed account observation — 2026-09-15

- ACCOUNT_EXISTS: YES
- ADMIN_ACCESS_AVAILABLE: YES
- PUBLIC_SCHEDULER_ACTIVE: NO / BLOCKED
- OBSERVED_REASON: expired trial
- OBSERVED_EXPIRATION_DATE: 2022-11-26
- Calendar/admin UI: accessible; current calendar displays zero appointments.
- Account notice: "Your trial expired on November 26, 2022. Subscribe now to continue using your scheduling page."
- ACUITY_ACCOUNT_REACTIVATION_BLOCKED: YES, until active subscription and public scheduling are confirmed.

Stage 4.3 adds confirmed public links and the account-generated snippet below.
Owner inspection also reports legacy business/provider/offering configuration and
Central Time in the scheduling preview. These are not approved Wandering Luna
offerings or timezone decisions. Account cleanup and subscription changes are
separate owner/admin actions, not authorized engineering changes.

Stage 4.3 read-only browser observation: both supplied public entry points display
"Scheduling is currently unavailable" and say bookings are paused. No booking,
admin action or payment was attempted. URL/snippet inputs are now confirmed;
account activation and operational readiness remain blocked.

Keep Production's scheduler unconfigured while activation is blocked. Stage 4.3
explicitly authorizes the real URL in local and branch-specific Preview builds
to validate the wrapper independently of transaction readiness.

## Account

Stage 4.4 readiness check: on 2026-09-16 at 03:41:04–03:41:05 UTC
(September 15, 23:41 America/New_York), fresh read-only browser requests to
both public URLs below returned HTTP 200 with "Scheduling is currently
unavailable" and bookings paused. An HTTP 200 error page is not an active
scheduler. ACCOUNT_READINESS_BLOCKED remains in effect; active acceptance stopped.
Current subscription/billing status was not inspected in admin.

- Wandering Luna business identity and account ownership approved: BUSINESS_FACT_REQUIRED
- Legacy public branding/offering/provider cleanup completed: BUSINESS_FACT_REQUIRED
- Actual Wandering Luna catalog ready for acceptance: BUSINESS_FACT_REQUIRED

The unavailable public page cannot establish that legacy content has been
removed or that real classes exist. Earlier owner-reported legacy data and
Central Time remain unresolved until owner confirmation and active UI inspection.

- Active subscription after reactivation (yes/no): BUSINESS_FACT_REQUIRED
- Current plan: BUSINESS_FACT_REQUIRED
- Account ownership and billing responsibility confirmed (no billing details): BUSINESS_FACT_REQUIRED
- Scheduler language: BUSINESS_FACT_REQUIRED
- Business timezone (verify America/Puerto_Rico with owner): BUSINESS_FACT_REQUIRED

## Scheduler

- General Scheduling Page URL: https://wandering-luna-schedule.as.me/
- CUSTOM_PUBLIC_URL_EXISTS: YES
- Public owner identifier: 27665077
- Confirmed iframe src: https://app.acuityscheduling.com/schedule.php?owner=27665077&ref=embedded_csp
- Exact copied Embed Scheduler snippet: supplied by owner; preserved below.
- Preview entry point: supplied default scheduler, without invented filters. Final customer-facing General Scheduler versus All Classes decision after account cleanup: BUSINESS_FACT_REQUIRED
- Real public appointmentType/class selectors, if needed: BUSINESS_FACT_REQUIRED
- Real calendarID and operational reason, only if needed: BUSINESS_FACT_REQUIRED

Recommend All Classes if the account also contains other appointment families.
Confirm the account structure before choosing; do not construct a URL manually.

Review the supplied snippet before activation: extract only the iframe src,
decode HTML ampersand separators, and compare host/path/query with
parseSchedulerUrl(). Extend the parser and add a public-shape regression test
only if the real official snippet demonstrates a legitimate unsupported shape.
Never retain customer prefill or private parameters. The supplied exact src and
branded URL both validate unchanged; no parser extension is needed. The recovery
link uses the same iframe src to preserve the same booking state. Booking-button
and booking-bar refs are intentionally rejected.

```html
<iframe
  src="https://app.acuityscheduling.com/schedule.php?owner=27665077&ref=embedded_csp"
  title="Schedule Appointment"
  width="100%"
  height="800"
  frameBorder="0"
  allow="payment">
</iframe>
<script
  src="https://embed.acuityscheduling.com/js/embed.js"
  type="text/javascript">
</script>
```

This is a public reference snippet, not raw HTML to inject into React. The existing
component provides a localized accessible title and loads embed.js via next/script.

## Offerings — repeat for every actual appointment type

- Existing appointment type inventory and which are Group Classes: BUSINESS_FACT_REQUIRED
- Customer-facing name and real public selector: BUSINESS_FACT_REQUIRED
- Duration: BUSINESS_FACT_REQUIRED
- Price: BUSINESS_FACT_REQUIRED
- Confirmed location / meeting point: BUSINESS_FACT_REQUIRED
- Capacity: BUSINESS_FACT_REQUIRED
- Recurrence and actual dates/times: BUSINESS_FACT_REQUIRED
- Calendar assignment: BUSINESS_FACT_REQUIRED

Marketing graphics are context only; do not create offerings from them.

## Availability

- Weekly availability: BUSINESS_FACT_REQUIRED
- Minimum booking notice / cutoff: BUSINESS_FACT_REQUIRED
- Maximum booking horizon: BUSINESS_FACT_REQUIRED
- Cancellation/rescheduling limits: BUSINESS_FACT_REQUIRED
- Padding/buffers: BUSINESS_FACT_REQUIRED

## Payments

- Payment processor connected (yes/no; processor name only): BUSINESS_FACT_REQUIRED
- Stripe connected (yes/no): BUSINESS_FACT_REQUIRED
- Payment required at booking (yes/no): BUSINESS_FACT_REQUIRED
- Full amount / deposit / none (deposit policy if applicable): BUSINESS_FACT_REQUIRED
- Existing package/subscription usage, if any: BUSINESS_FACT_REQUIRED

## Policies

- Cancellation/rescheduling policy: BUSINESS_FACT_REQUIRED
- Weather policy: BUSINESS_FACT_REQUIRED
- Refund versus credit policy: BUSINESS_FACT_REQUIRED

## Forms

- Intake questions (configuration only, no participant answers): BUSINESS_FACT_REQUIRED
- Waiver/terms text or approval status: BUSINESS_FACT_REQUIRED
- Minor participant requirements, if applicable: BUSINESS_FACT_REQUIRED

## Communication

- Confirmation email configuration: BUSINESS_FACT_REQUIRED
- Reminder email configuration: BUSINESS_FACT_REQUIRED
- SMS enabled and configuration, if applicable: BUSINESS_FACT_REQUIRED
- Cancellation/rescheduling messaging: BUSINESS_FACT_REQUIRED

Return this sheet before live activation. Account language, payment policy,
waiver approval and booking acceptance are owner decisions, not code defaults.


## Live online classes — activation inputs

- Stable public online-only scheduler src: BUSINESS_FACT_REQUIRED
- Online catalog scope (e.g. owner-confirmed online calendar) and future classes remain visible without website edits: BUSINESS_FACT_REQUIRED
- Real online Group Classes, calendar assignment, duration, capacity, dates/timezone, recurrence and prices: BUSINESS_FACT_REQUIRED
- Meeting provider chosen and connected/configured by owner: BUSINESS_FACT_REQUIRED
- Private joining instructions delivered correctly by Acuity confirmations and reminders: BUSINESS_FACT_REQUIRED
- Payment policy/processor, waiver/intake, cancellation rules and recording expectations reviewed: BUSINESS_FACT_REQUIRED

The website uses NEXT_PUBLIC_ACUITY_ONLINE_CLASSES_URL only after review. Do not
supply a private meeting URL. No class IDs or online catalog have been invented.
Choose a stable Acuity entry point that includes future online classes; a link to
one appointment type may omit new types. If Acuity supplies a currently unsupported
public URL shape, review it before changing the parser. Do not manually invent
category or provider parameters. Missing/invalid configuration shows Coming Soon.
