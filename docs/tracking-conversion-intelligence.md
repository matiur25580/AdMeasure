# Tracking and conversion intelligence

## Tracking records

A tracking record is tenant-scoped and links an approved/active campaign to a channel, HTTP(S) destination and UTM source/medium/campaign metadata. Each record receives an opaque random code. Credentials embedded in destination URLs and non-HTTP(S) protocols are rejected. Managers can pause or reactivate records.

This milestone registers link metadata; it does not yet provide a public redirect endpoint, click-stream capture or ad-platform connector.

## Conversion event ingestion

Conversion events are accepted only from authenticated organization members and must reference an active tracking record and active campaign in the same tenant. Each event includes an organization-scoped idempotency key, event type, occurred-at timestamp, integer minor-unit value, currency and explicit consent confirmation.

Quality checks reject:
- missing/false consent or unexpected payload fields (including customer identifiers)
- duplicate event keys within the organization
- unknown or paused tracking codes
- campaigns not active at ingestion
- event timestamps materially in the future or older than 365 days
- timestamps outside the campaign schedule
- currency mismatches between event and campaign

Accepted events retain the tracking record, campaign, channel and a list of passed quality checks. The conversion schema deliberately excludes direct customer identity fields.

## Attribution model definitions

Organizations may define first-touch, last-touch, linear or position-based models with a 1–90 day lookback window. Only one model may be active per organization; definitions may be archived. Model activation uses a unique partial index as a concurrency guard.

These are governed definitions only. Multi-touch credit calculation is not enabled because this milestone does not yet capture a complete sequence of customer interactions/clicks.

## Tenant and role controls

All endpoints require an active organization membership resolved by the API. Campaign and tracking-link lookups are scoped to the resolved organization. Campaign managers and marketing analysts may register tracking records and ingest events; owners/admins can also do so. Attribution definitions can be managed by owners, admins and marketing analysts.

## Known limitations

- No public click redirect, click-through event stream, ad-platform connector, conversion webhook authentication/signature, customer journey graph, identity stitching or PII processing.
- Accepted-event quality totals describe events accepted by this API; rejected attempts are returned as errors and are not persisted as a rejected-event warehouse.
- Model activation and tracking/conversion writes are not multi-document transactions. Production hardening should use transactions/outbox and a dedicated ingestion key strategy.
- No attribution credit, ROAS, CAC or ROI is calculated in this milestone.
