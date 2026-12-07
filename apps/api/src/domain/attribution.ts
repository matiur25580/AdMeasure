export interface ConsentedTouchpointFilterInput {
  organizationId: unknown;
  journeyHash: string;
  start: Date;
  end: Date;
}

/** Restrict attribution inputs to consented touchpoints for one tenant and journey window. */
export function buildConsentedTouchpointFilter(input: ConsentedTouchpointFilterInput) {
  return {
    organizationId: input.organizationId,
    journeyHash: input.journeyHash,
    consentCaptured: true,
    occurredAt: { $gte: input.start, $lte: input.end },
  };
}
