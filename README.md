# AdMeasure

Enterprise marketing intelligence platform connecting campaign planning, channel performance and conversion outcomes.

## Milestone roadmap

1. **Enterprise foundation** — typed MERN workspaces, validated configuration, secure API defaults, health checks, tests and CI.
2. **Identity and organization tenancy** — account registration/login, salted password hashing, short-lived access JWTs, rotating HttpOnly refresh sessions, organization provisioning, membership and role checks.
3. **Campaign and budget registry** — delivered: tenant-scoped campaign CRUD/listing, channel budget allocation, lifecycle transitions, finance approval and append-only campaign event history.
4. **Tracking and conversion intelligence** — delivered: tenant-scoped tracking records, consent-aware idempotent conversion ingestion, attribution model definitions and event quality validation.
5. **Performance and ROI analytics** — planned: transparent channel comparisons, cohort summaries and explainable ROI reports.

See [identity and tenancy design](docs/identity-and-tenancy.md). Capabilities are represented as implemented only after delivery and validation.

## Local development

Requirements: Node.js 22+ and MongoDB. Copy `.env.example` to `.env`, set a unique `JWT_SECRET` (32+ characters), then run `npm install` and `npm run dev`.

The API listens on port 4000 and Vite on port 5173 by default. Run `npm run typecheck`, `npm test` and `npm run build` for validation.

Use synthetic campaign data only. Do not commit ad-platform credentials, customer identifiers, personal data or proprietary campaign exports.
