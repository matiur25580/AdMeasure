export function calculateCampaignPerformance(input:{plannedBudgetCents:number;spendCents:number;purchaseRevenueCents:number;totalConversionValueCents:number;conversionCount:number}){
 const spendCents=Math.max(0,input.spendCents);
 const purchaseRevenueCents=Math.max(0,input.purchaseRevenueCents);
 const budget=Math.max(0,input.plannedBudgetCents);
 return {
  spendCents,
  purchaseRevenueCents,
  totalConversionValueCents:Math.max(0,input.totalConversionValueCents),
  conversionCount:Math.max(0,input.conversionCount),
  budgetRemainingCents:Math.max(0,budget-spendCents),
  overBudgetCents:Math.max(0,spendCents-budget),
  budgetUtilizationPercent:budget?Number((spendCents/budget*100).toFixed(2)):null,
  roas:spendCents?Number((purchaseRevenueCents/spendCents).toFixed(4)):null,
  roiPercent:spendCents?Number(((purchaseRevenueCents-spendCents)/spendCents*100).toFixed(2)):null
 };
}
