import {describe,expect,it} from "vitest";
import {renderToStaticMarkup} from "react-dom/server";
import {PerformanceWorkspace} from "./PerformanceWorkspace";
const props={token:"test-token",organizationId:"507f1f77bcf86cd799439011",campaigns:[{_id:"507f1f77bcf86cd799439012",campaignCode:"SPRING-01",name:"Spring acquisition",status:"active",budgetCents:100000,currency:"USD",startsAt:"2026-01-01T00:00:00.000Z",endsAt:"2026-12-31T00:00:00.000Z",channelAllocations:[{channel:"search",budgetCents:100000}]}]};
describe("AdMeasure performance workspace",()=>{
 it("renders performance reporting and clarifies purchase-only ROAS",()=>{
  const html=renderToStaticMarkup(<PerformanceWorkspace {...props} role="finance"/>);
  expect(html).toContain("Performance &amp; budget intelligence");
  expect(html).toContain("Record actual campaign spend");
  expect(html).toContain("purchase conversion values only");
 });
 it("hides spend entry controls from non-finance roles",()=>{
  const html=renderToStaticMarkup(<PerformanceWorkspace {...props} role="marketing_analyst"/>);
  expect(html).toContain("Campaign performance");
  expect(html).not.toContain("Record actual campaign spend");
 });
});
