# AdMeasure architecture baseline

## Workspace boundaries

- `apps/web`: React + TypeScript interface built with Vite.
- `apps/api`: Express + TypeScript HTTP API.
- MongoDB is the intended persistence layer; Mongoose is installed for future marketing-domain persistence. No campaign, spend or attribution collections are claimed in this milestone.

## API conventions

- Version routes under `/api/v1`.
- Return structured JSON errors with stable machine-readable codes.
- Validate environment variables at process startup.
- Apply Helmet, bounded JSON parsing and explicit CORS origin.
- Keep health checks independent of MongoDB availability.

## Marketing data handling

- Use synthetic campaigns, spend and conversion examples in development and tests.
- Do not commit ad-platform credentials, customer identifiers, personal data or proprietary campaign exports.
- Future integrations should use scoped credentials and documented ingestion contracts.
- Attribution outputs should expose model assumptions and input coverage; avoid presenting modeled results as observed facts.

## Current limitations

This foundation does not yet provide authentication, organization tenancy, campaign registry, budget management, channel integrations, tracking events, conversion ingestion, audience segmentation, attribution modeling, ROI calculations, dashboards or analytics.
