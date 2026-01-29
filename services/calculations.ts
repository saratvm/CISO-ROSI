
import { ScenarioInputs, ScenarioCalculations } from '../types';

export const calculateMetrics = (inputs: ScenarioInputs): ScenarioCalculations => {
  const { 
    assetValue, 
    exposureFactor, 
    aro, 
    solutionCost, 
    mitigationEffectiveness, 
    solutionLifespan 
  } = inputs;

  // Single Loss Expectancy (SLE) = Asset Value × Exposure Factor
  const sle = assetValue * exposureFactor;

  // Annualized Loss Expectancy (ALE_current) = SLE × ARO
  const aleCurrent = sle * aro;

  // Risk Reduction = ALE_current × Mitigation Effectiveness
  const riskReduction = aleCurrent * mitigationEffectiveness;

  // ALE_mitigated = ALE_current - Risk Reduction
  const aleMitigated = aleCurrent - riskReduction;

  // Annual Cost Savings = Risk Reduction
  const annualCostSavings = riskReduction;

  // Amortized Solution Cost = Solution Cost / Solution Lifespan
  const amortizedCost = solutionCost / solutionLifespan;

  // Net Annual Benefit = Annual Cost Savings - Amortized Solution Cost
  const netAnnualBenefit = annualCostSavings - amortizedCost;

  // ROSI = (Net Annual Benefit / Amortized Solution Cost) × 100%
  // Edge case: if amortized cost is 0, ROSI is effectively infinite or undefined
  const rosi = amortizedCost > 0 ? (netAnnualBenefit / amortizedCost) * 100 : 0;

  // Break-Even Point = Solution Cost / Annual Cost Savings (in months)
  // 12 months in a year multiplier
  const breakEvenMonths = annualCostSavings > 0 ? (solutionCost / annualCostSavings) * 12 : 999;

  return {
    sle,
    aleCurrent,
    riskReduction,
    aleMitigated,
    annualCostSavings,
    amortizedCost,
    netAnnualBenefit,
    rosi,
    breakEvenMonths,
  };
};

export const formatCurrency = (val: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(val);
};

export const formatPercent = (val: number) => {
  return val.toFixed(1) + '%';
};
