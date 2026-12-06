import {describe,expect,it} from "vitest";
import {renderToStaticMarkup} from "react-dom/server";
import {IntelligenceWorkspace} from "./IntelligenceWorkspace";
describe("AdMeasure tracking and attribution workspace",()=>{
 it("renders tracking, consent and attribution controls",()=>{
  const html=renderToStaticMarkup(<IntelligenceWorkspace token="test-token" organizationId="507f1f77bcf86cd799439011" role="campaign_manager" campaigns={[]}/>);
  expect(html).toContain("TRACKING &amp; CONVERSION INTELLIGENCE");
  expect(html).toContain("Create tracking link");
  expect(html).toContain("Record a touchpoint");
  expect(html).toContain("Explain conversion attribution");
 });
});
