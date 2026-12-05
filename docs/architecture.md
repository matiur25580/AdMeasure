# AdMeasure architecture baseline

## Workspace boundaries

- `apps/web`: React + TypeScript interface built with Vite.
- `apps/api`: Express + TypeScript HTTP API.
- MongoDB/Mongoose persists accounts, organizations, memberships and sessions. Marketing-domain collections are future milestones.

## API conventions

- Version routes under `/api/v1`.
- Return structured JSON errors with stable machine-readable codes.
- Validate environment variables at process startup.
- Apply Helmet, bounded JSON parsing and explicit credentialed CORS.
- Keep health checks independent of MongoDB availability.

## Security and marketing data handling

- Passwords use scrypt with independent random salts.
- Access JWTs are short-lived and signed with HMAC-SHA256; protected requests also check persisted session and active account state.
- Refresh tokens are opaque random values, stored as SHA-256 digests and rotated atomically.
- Refresh cookies are HttpOnly, SameSite=Strict and Secure in production.
- Membership is resolved server-side for every organization-scoped request.
- Use synthetic campaign and conversion data. Do not commit ad-platform credentials, customer identifiers, personal data or proprietary campaign exports.

## Current limitations

No MFA/SSO, email verification, password reset, rate limiting, account lockout, invitation delivery, key rotation, independent security review, campaign registry, budget management, platform connectors, tracking/conversion ingestion, audience segmentation, attribution modeling, ROI calculations or analytics.
