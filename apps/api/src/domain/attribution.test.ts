import {describe,expect,it} from "vitest";
import {buildConsentedTouchpointFilter} from "./attribution.js";

describe("buildConsentedTouchpointFilter",()=>{
  it("requires explicit consent and scopes the journey to the tenant and lookback window",()=>{
    const organizationId="507f1f77bcf86cd799439011";
    const start=new Date("2026-11-01T00:00:00.000Z");
    const end=new Date("2026-12-01T00:00:00.000Z");
    expect(buildConsentedTouchpointFilter({organizationId,journeyHash:"hashed-journey",start,end})).toEqual({
      organizationId,
      journeyHash:"hashed-journey",
      consentCaptured:true,
      occurredAt:{$gte:start,$lte:end},
    });
  });
});
