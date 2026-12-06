# Campaign and budget governance

## Campaign registry

Campaigns are organization-scoped records with a tenant-unique code, name, objective, total budget, ISO currency, channel allocations, date window and lifecycle state. Amounts are represented as integer minor units to avoid floating-point currency arithmetic.

Campaign listing supports bounded pagination, status filtering and a sanitized text query. Detail responses include the campaign's lifecycle event history.

## Budget controls

- A campaign must contain at least one channel allocation.
- A channel may appear only once in a campaign allocation set.
- Every allocation must be a positive integer amount in minor units.
- The sum of channel allocations cannot exceed the campaign total budget.
- Campaign codes are unique within each organization.
- Currency is a three-letter ISO-style code and is normalized to uppercase.

## Approval and lifecycle

- Campaign managers, owners and admins can create, edit, submit and activate campaigns.
- Finance, owners and admins can approve or reject submitted campaigns.
- The creator cannot approve or reject their own campaign.
- Rejections require a review comment.
- Allowed lifecycle: draft → pending approval → approved/rejected → active → paused/completed.
- Activation is restricted to the campaign's configured date window.
- Every create, update, submit, decision and lifecycle transition appends a campaign event with actor, old/new status and optional comment.

## Tenant boundary

The nested campaign router inherits the organization route parameter. Authentication and active organization membership are checked before handlers. Every campaign and event query includes the server-resolved organization ID; the client cannot grant itself tenant access by supplying an organization ID.

## Operational boundaries

- No ad-platform connector, spend ingestion, tracking pixel, conversion event pipeline, attribution model or ROI calculation is included in this milestone.
- No currency conversion is performed. Each campaign uses one declared currency.
- Budget approvals are workflow records, not purchase orders or accounting commitments.
- Campaign writes and audit event inserts are separate MongoDB writes rather than a multi-document transaction; production deployment should use transactions or an outbox for strict event/state consistency.
- Use synthetic campaign data only. Do not commit ad-platform credentials, customer identifiers, personal data or proprietary campaign exports.
