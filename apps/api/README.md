# AdMeasure API

Express 5 + TypeScript API. Run `npm run dev:api` from the repository root after configuring `.env` and starting MongoDB.

## Identity endpoints

- `POST /api/v1/auth/register` — create account, organization, owner membership and session.
- `POST /api/v1/auth/login` — authenticate and issue a short-lived access token.
- `POST /api/v1/auth/refresh` — atomically rotate the HttpOnly refresh cookie.
- `POST /api/v1/auth/logout` and `/logout-all` — revoke sessions.
- `GET /api/v1/auth/me` — current account and active organizations.
- `POST /api/v1/auth/organizations` — create an organization.
- `GET /api/v1/auth/organizations/:organizationId/members` — tenant-scoped member list.
- `PATCH /api/v1/auth/organizations/:organizationId/members/:userId/role` — owner/admin role management.

Access tokens use `Authorization: Bearer <token>`. Refresh tokens are HttpOnly, SameSite=Strict cookies and are never returned in JSON. Membership is resolved server-side; client organization IDs are selectors, not proof of access.

Roles: owner, admin, campaign_manager, marketing_analyst, finance, viewer. Only owners can grant admin; owner membership cannot be changed through member administration.

Use a unique `JWT_SECRET` (32+ characters) in production. MFA, email verification, password reset, rate limiting, invitations, external SSO, refresh-family replay detection and independent security review are not included.

## Campaign and budget registry

All campaign routes require a bearer access token and active membership in the organization identified in the route. The API resolves the member role server-side; a supplied organization ID is never authorization.

- `GET /api/v1/organizations/:organizationId/campaigns?page=1&limit=20&status=draft&q=spring` — tenant-scoped, paginated search.
- `POST /api/v1/organizations/:organizationId/campaigns` — create a draft with campaign code, objective, total budget in minor currency units, date range and channel allocations.
- `GET /api/v1/organizations/:organizationId/campaigns/:campaignId` — campaign and lifecycle event history.
- `PATCH /api/v1/organizations/:organizationId/campaigns/:campaignId` — revise a draft or rejected plan.
- `POST /api/v1/organizations/:organizationId/campaigns/:campaignId/submit` — submit for finance/admin review.
- `PATCH /api/v1/organizations/:organizationId/campaigns/:campaignId/decision` — body `{ "decision": "approve" | "reject", "comment": "..." }`.
- `POST /api/v1/organizations/:organizationId/campaigns/:campaignId/activate`, `/pause`, `/complete` — validated lifecycle transitions.

Campaign managers create and submit plans. Owners/admins/finance reviewers approve or reject, and creators cannot review their own submissions. Allocations must be unique by channel and their sum cannot exceed the total budget. Currency values are stored as integer minor units. Campaign lifecycle events are append-only through the application API.

## Campaign and budget registry

All campaign routes require a bearer access token and active membership in the organization identified by the route. The API resolves membership server-side.

- `GET /api/v1/organizations/:organizationId/campaigns?page=1&limit=20&status=draft&q=...` — tenant-scoped listing and filters.
- `POST /api/v1/organizations/:organizationId/campaigns` — create a draft with campaign code, objective, currency, date window, total budget in minor currency units and channel allocations.
- `GET /api/v1/organizations/:organizationId/campaigns/:campaignId` — campaign plus lifecycle event history.
- `PATCH /api/v1/organizations/:organizationId/campaigns/:campaignId` — edit draft/rejected campaign plans.
- `POST /api/v1/organizations/:organizationId/campaigns/:campaignId/submit` — submit a draft for approval.
- `PATCH /api/v1/organizations/:organizationId/campaigns/:campaignId/decision` — finance, owner or admin approval/rejection.
- `POST /api/v1/organizations/:organizationId/campaigns/:campaignId/activate`, `/pause`, `/complete` — guarded lifecycle transitions.

Campaign codes are unique within a tenant. Channel allocations must be unique and their sum cannot exceed the total budget. Campaign creator self-approval is blocked. Lifecycle events are recorded in a separate append-only collection. Amounts are stored as integer minor units (for example, cents).
