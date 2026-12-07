# AdMeasure

**Enterprise campaign planning, consent-aware measurement and marketing performance intelligence platform.** AdMeasure connects campaign approvals, channel budgets, tracking governance, conversion quality, deterministic attribution previews and finance-recorded spend in one organization-scoped workspace.

> **Demo safety:** The 12 dashboard illustrations below are conceptual mockups, not captured screenshots of a running production system. Use synthetic campaign and journey data only. No ad-platform credentials, customer identifiers, live pixel collection or external spend connectors are configured.

## Product capabilities

1. **Identity and organization tenancy** — salted password hashing, short-lived access tokens, rotating HttpOnly refresh sessions, organization memberships and role-based permissions.
2. **Campaign and budget governance** — tenant-unique campaign codes, integer minor-unit budgets, channel allocations, independent finance approval and explicit lifecycle transitions.
3. **Tracking and conversion intelligence** — opaque tracking codes, safe HTTP(S) destinations, explicit consent, hashed journey keys, idempotent conversion ingestion and tenant validation.
4. **Attribution governance** — versioned first-touch, last-touch, linear and position-based definitions; consent-filtered, deterministic previews with exact minor-unit reconciliation.
5. **Campaign performance analytics** — append-only actual spend ledger, channel comparisons, purchase-only ROAS/ROI, budget pacing, overrun visibility and daily trends.
6. **Security and data quality** — Zod validation, organization-scoped queries, role gates, unique indexes, currency/schedule checks and structured errors.

## Performance analytics and spend ledger

Finance, owners and admins can record campaign spend in integer minor currency units. Entries are append-only and use organization-scoped idempotency keys. Credit and debit adjustments correct earlier entries without overwriting history.

- **Purchase value** includes only accepted purchase events.
- **ROAS** = purchase value / recorded spend.
- **Purchase ROI** = (purchase value − recorded spend) / recorded spend.
- **Budget utilization** = recorded spend / planned campaign budget.
- Non-purchase conversion values remain separate and are not presented as revenue.

ROAS and ROI are unavailable when no spend is recorded. Currency values are never combined across currencies. Results are only as reliable as the manually recorded spend and the meaning of the purchase values. See [campaign performance analytics](docs/campaign-performance-analytics.md).

## Dashboard illustrations

The following images are **illustrative dashboard mockups** for product storytelling. They are not real application screenshots, do not show live account data and do not imply ad-platform integrations.

### 1. Executive marketing performance

![Illustrative AdMeasure executive marketing performance](docs/dashboard-illustrations/01-executive-performance.svg)

An executive overview of campaign spend, purchase value, ROAS and budget utilization, separated by currency.

### 2. Campaign portfolio overview

![Illustrative AdMeasure campaign portfolio overview](docs/dashboard-illustrations/02-campaign-portfolio.svg)

A campaign portfolio view connecting lifecycle state, planned budgets, recorded spend and observed conversions.

### 3. Channel budget allocation

![Illustrative AdMeasure channel budget allocation](docs/dashboard-illustrations/03-channel-allocation.svg)

A channel allocation view that makes planned budget distribution and channel ownership explicit.

### 4. Actual spend ledger

![Illustrative AdMeasure actual spend ledger](docs/dashboard-illustrations/04-spend-ledger.svg)

An append-only spend ledger for finance teams, with idempotency keys, references and adjustment entries.

### 5. Purchase conversion performance

![Illustrative AdMeasure purchase conversion performance](docs/dashboard-illustrations/05-purchase-performance.svg)

A conversion performance view that separates purchase value from non-purchase conversion values.

### 6. Channel ROAS comparison

![Illustrative AdMeasure channel roas comparison](docs/dashboard-illustrations/06-channel-roas.svg)

A channel comparison view for recorded spend and purchase-based ROAS within one campaign currency.

### 7. Budget pacing and overrun

![Illustrative AdMeasure budget pacing and overrun](docs/dashboard-illustrations/07-budget-pacing.svg)

A pacing workspace highlighting planned budget remaining, utilization and overspend signals.

### 8. Daily conversion trend

![Illustrative AdMeasure daily conversion trend](docs/dashboard-illustrations/08-daily-trend.svg)

A daily trend view combining accepted conversions, purchase value and recorded spend.

### 9. Attribution model governance

![Illustrative AdMeasure attribution model governance](docs/dashboard-illustrations/09-attribution-governance.svg)

A governance view for versioned attribution definitions, activation state and lookback windows.

### 10. Consent-aware tracking quality

![Illustrative AdMeasure consent-aware tracking quality](docs/dashboard-illustrations/10-tracking-quality.svg)

A tracking quality view emphasizing explicit consent, tenant validation and accepted-event boundaries.

### 11. Finance adjustments and audit

![Illustrative AdMeasure finance adjustments and audit](docs/dashboard-illustrations/11-finance-adjustments.svg)

A finance audit view showing spend credits/debits as compensating entries rather than destructive edits.

### 12. Campaign ROI report

![Illustrative AdMeasure campaign roi report](docs/dashboard-illustrations/12-roi-report.svg)

A campaign report explaining purchase revenue, recorded spend, ROAS and purchase ROI assumptions.

## Architecture

- `apps/web` — React, TypeScript and Vite.
- `apps/api` — Node.js, Express 5, TypeScript, Zod and Mongoose.
- MongoDB — users, organizations, memberships, sessions, campaigns, campaign events, tracking links, touchpoints, conversions, attribution models and spend entries.
- GitHub Actions — Node.js 22 typecheck, unit tests and build.

## Local development

**Requirements:** Node.js 22+ and MongoDB.

1. Copy `.env.example` to `.env`.
2. Configure MongoDB and set a unique `JWT_SECRET` with at least 32 characters.
3. Run `npm install` and `npm run dev`.

The API defaults to port 4000 and Vite to port 5173.

## Validation

```bash
npm run typecheck
npm test
npm run build
```

## Security and privacy boundaries

- Organization IDs are selectors; active membership is resolved server-side.
- Campaign, tracking link, conversion, touchpoint and spend records are tenant-scoped.
- Conversion schemas do not accept direct customer identifiers; raw journey keys are hashed before persistence.
- Explicit consent is required for touchpoints and conversion events.
- Spend entries are append-only and deduplicated by an organization-scoped key.
- No ad-platform connectors, live pixel collection, public redirect service, cross-device identity stitching or customer PII processing are claimed as implemented.
- No causal lift, incrementality or audited finance reporting is claimed. Use synthetic data for demonstrations.

## Project status

Milestones 1–4 establish the enterprise foundation, tenancy, campaign registry and consent-aware tracking/attribution preview. The performance extension adds finance-recorded spend and transparent purchase-based reporting. Production use would still require independent security/privacy review, provider integrations, ingestion hardening, reconciliation controls and operational monitoring.