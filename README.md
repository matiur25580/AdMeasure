# AdMeasure

Enterprise marketing intelligence platform connecting campaign planning, channel performance and conversion outcomes.

## Milestone roadmap

1. **Enterprise foundation** — typed MERN workspaces, validated configuration, secure API defaults, health checks, tests and CI.
2. **Identity and organization tenancy** — planned: account sessions, organization membership, role-based access and tenant isolation.
3. **Campaign and budget registry** — planned: campaign lifecycle, channel allocations, spend plans and approval boundaries.
4. **Tracking and conversion intelligence** — planned: tracking records, conversion events, attribution model definitions and data quality controls.
5. **Performance and ROI analytics** — planned: transparent channel comparisons, cohort summaries and explainable ROI reports.

Capabilities are considered implemented only after delivery and validation.

## Local development

Requirements: Node.js 22+ and MongoDB. Copy `.env.example` to `.env`, then run `npm install` and `npm run dev`.

The API listens on port 4000 and Vite on port 5173 by default. Run `npm run typecheck`, `npm test` and `npm run build` for validation.

Use synthetic campaign data only. Do not commit ad-platform credentials, customer identifiers, personal data or proprietary campaign exports.
