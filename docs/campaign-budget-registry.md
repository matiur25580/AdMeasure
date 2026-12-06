# Campaign and budget registry

## Campaign record

Each campaign belongs to one organization and includes a tenant-unique code, name, objective, lifecycle status, currency, total budget, schedule and channel allocations. Budget amounts are integer minor currency units to avoid floating-point arithmetic in persistence.

Supported objectives: awareness, traffic, leads, conversions, engagement and retention. Supported channels: search, social, display, video, email, affiliate, influencer, offline and other.

## Budget validation

- Campaign code is unique within an organization.
- Start date must precede end date.
- At least one channel allocation is required; a channel may appear only once.
- The sum of channel allocations cannot exceed the total budget. Unallocated budget remains available for later planning.
- Amounts are validated as positive integers in minor currency units at the API boundary.

## Approval and lifecycle

Draft/rejected plans may be revised and submitted. A pending plan can be approved or rejected by an owner, admin or finance member. Campaign creators cannot approve or reject their own submissions. Approved campaigns may be activated only within their scheduled date range. Active campaigns may be paused or completed; paused campaigns may be completed.

Transitions emit campaign event records with actor, previous status, next status and optional review comment. These events are append-only through the API.

## Tenant and role controls

All endpoints require an authenticated account and active organization membership. Organization IDs are selectors; authorization is resolved from the persisted membership. Owners, admins and campaign managers can create, edit, submit and operate campaigns. Owners, admins and finance members can review submitted plans. All database queries are tenant-filtered.

## Known limitations

- Event writes and campaign state updates are not yet in a multi-document transaction; production hardening should use MongoDB transactions or an outbox to prevent state/event divergence.
- The registry does not connect to ad platforms, ingest live spend, schedule budget pacing, execute media buys, or calculate realized ROI.
- No multi-currency conversion, tax treatment, invoicing or financial ledger is provided.
- Use synthetic data only. Do not store customer-level identifiers or platform credentials.
