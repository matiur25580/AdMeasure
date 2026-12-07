# Tracking, conversion and attribution

## Tracking links

- A tracking link belongs to one organization and one approved or active campaign.
- Each link receives a random opaque tracking code and stores its channel, destination URL and UTM source/medium.
- Destinations must be HTTP(S) URLs without embedded credentials.
- Links can be paused or reactivated by campaign managers, admins or owners.

## Consent-aware journey data

- Touchpoints record click or page-view activity against an active tracking link and active campaign.
- Conversion events are accepted only when explicit consent is asserted, the tracking code is active, the campaign is active, the event timestamp is within the campaign schedule and the currency matches the campaign.
- Journey keys are hashed with SHA-256 before persistence; raw journey keys are never stored.
- Conversion event keys are unique per organization to prevent duplicate conversion ingestion.
- Events outside the permitted timestamp window are rejected. Events older than 365 days and events materially in the future are rejected.
- Conversion and touchpoint listing is tenant-scoped. No customer names, email addresses, phone numbers or raw ad-platform credentials are part of these schemas.

## Attribution models

Attribution definitions are versioned per organization and support:
- First touch — all credit to the earliest eligible touchpoint
- Last touch — all credit to the latest eligible touchpoint
- Linear — equal credit across eligible touchpoints
- Position based — 40% to first touch, 40% to last touch and 20% split across middle touches (for a single touchpoint, 100% credit)

Models define a 1–90 day lookback window. A single active model is enforced per organization. Activation archives the previously active model.

## Explainable preview

The attribution preview accepts one conversion event and one active model, finds only touchpoints with `consentCaptured: true` sharing the same hashed journey key within the lookback window, orders them deterministically, computes normalized weights, and allocates integer minor units using largest-remainder rounding. Historical or directly inserted records without explicit consent are excluded from attribution. The returned credits sum to 100% and allocated value reconciles exactly to the conversion amount.

No eligible touchpoints yields an explicit empty attribution result rather than invented channel credit.

## Data-quality controls

Ingestion checks include tenant ownership, active tracking link, active campaign, campaign date window, explicit consent, currency match, event timestamp bounds and unique event key. The quality endpoint reports accepted conversion/touchpoint totals and accepted conversion value.

## Limitations

- Attribution is deterministic rule-based reporting, not causal lift measurement or a claim of incremental impact.
- Only touchpoints captured through this platform and linked by the same pseudonymous journey key participate in a preview.
- No cross-device identity resolution, ad-platform API ingestion, pixel deployment, consent-management platform integration, fraud detection or automated deduplication across providers is included.
- The system does not collect personal identifiers in these schemas. Use synthetic journey keys for portfolio demonstrations and complete a privacy/security review before any real production tracking.
- Currency values are never converted; a conversion must use the campaign currency.
