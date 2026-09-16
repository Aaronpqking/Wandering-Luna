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

Zero appointments does not establish that no appointment types or classes exist.
Keep NEXT_PUBLIC_ACUITY_SCHEDULER_URL blank while activation is blocked.

## Account

- Active subscription after reactivation (yes/no): BUSINESS_FACT_REQUIRED
- Current plan: BUSINESS_FACT_REQUIRED
- Account ownership and billing responsibility confirmed (no billing details): BUSINESS_FACT_REQUIRED
- Scheduler language: BUSINESS_FACT_REQUIRED
- Business timezone (verify America/Puerto_Rico with owner): BUSINESS_FACT_REQUIRED

## Scheduler

- General Scheduling Page URL: BUSINESS_FACT_REQUIRED
- Exact copied Embed Scheduler snippet (Scheduling Page → Link → Direct Links & Embedding): BUSINESS_FACT_REQUIRED
- Main website choice, General Scheduler or All Classes, and reason based on actual account structure: BUSINESS_FACT_REQUIRED
- Real public appointmentType/class selectors, if needed: BUSINESS_FACT_REQUIRED
- Real calendarID and operational reason, only if needed: BUSINESS_FACT_REQUIRED

Recommend All Classes if the account also contains other appointment families.
Confirm the account structure before choosing; do not construct a URL manually.

Review the supplied snippet before activation: extract only the iframe src,
decode HTML ampersand separators, and compare host/path/query with
parseSchedulerUrl(). Extend the parser and add a public-shape regression test
only if the real official snippet demonstrates a legitimate unsupported shape.
Never retain customer prefill or private parameters. No snippet has been supplied.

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
