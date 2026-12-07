import {describe,expect,it} from "vitest";
import {calculateCampaignPerformance} from "./performance.js";
describe("campaign performance calculations",()=>{
 it("calculates budget pacing and purchase-only ROAS/ROI",()=>{
  expect(calculateCampaignPerformance({plannedBudgetCents:100000,spendCents:50000,purchaseRevenueCents:150000,totalConversionValueCents:175000,conversionCount:12})).toMatchObject({budgetRemainingCents:50000,budgetUtilizationPercent:50,roas:3,roiPercent:200});
 });
 it("does not claim ROAS or ROI when spend is zero",()=>{
  expect(calculateCampaignPerformance({plannedBudgetCents:1000,spendCents:0,purchaseRevenueCents:2000,totalConversionValueCents:2500,conversionCount:2})).toMatchObject({roas:null,roiPercent:null,budgetUtilizationPercent:0});
 });
 it("reports overspend without negative remaining budget",()=>{
  expect(calculateCampaignPerformance({plannedBudgetCents:1000,spendCents:1200,purchaseRevenueCents:900,totalConversionValueCents:900,conversionCount:1})).toMatchObject({budgetRemainingCents:0,overBudgetCents:200,budgetUtilizationPercent:120,roas:0.75,roiPercent:-25});
 });
});
