# Campaign performance analytics and budget pacing

## Actual spend ledger
Finance, owners and admins can append spend entries for active, paused or completed campaigns. Each record contains an organization-scoped idempotency key, campaign, allocated channel, amount in integer minor currency units, currency, spend date, source metadata and optional statement reference/note.

Entry types are:
- `spend` — adds recorded spend.
- `debit_adjustment` — increases recorded spend to correct an under-reported amount.
- `credit_adjustment` — reduces recorded spend to correct an over-reported amount.

Entries are append-only. A correction is a new adjustment, never an edit or delete. Spend dates must fall within the campaign schedule; currency and channel must match the campaign. Channel allocations are enforced when tracking links and spend records are created. The organization-scoped unique spend key prevents duplicate ingestion.

## Performance analytics
`GET /api/v1/organizations/:organizationId/intelligence/analytics?from=ISO&to=ISO&campaignId=` returns campaign and channel comparisons for a maximum 365-day window. It includes recorded spend, accepted conversion count/value, purchase value, planned budget remaining, budget utilization, daily trend and currency-separated portfolio totals.

- **Purchase value** sums only accepted `purchase` events.
- **ROAS** is purchase value divided by recorded spend.
- **Purchase ROI** is (purchase value − recorded spend) divided by recorded spend.
- **Budget utilization** is recorded spend divided by planned campaign budget.
- **Other conversion value** is reported separately and is not treated as revenue.

ROAS and ROI are `null` when no spend has been recorded. Currency totals are never combined across currencies. Channel results are scoped to the campaign's approved budget allocations.

## API
- `GET /api/v1/organizations/:organizationId/intelligence/spend?campaignId=&limit=50` lists recent spend ledger entries.
- `POST /api/v1/organizations/:organizationId/intelligence/spend` records an append-only spend or adjustment entry; owner, admin and finance roles only.
- `GET /api/v1/organizations/:organizationId/intelligence/analytics?from=&to=&campaignId=` returns the performance report; any active organization member can read.

## Boundaries and assumptions
Spend is entered manually or recorded with a statement reference; there is no ad-platform spend connector or automatic import. Conversion value is user-supplied at ingestion. ROAS/ROI are meaningful only when purchase event values represent actual purchase revenue and spend records are complete. They are not causal lift estimates, audited financial statements or proof of incremental campaign impact. No customer identifiers are stored in the conversion schema. Use synthetic data for portfolio demonstrations.
