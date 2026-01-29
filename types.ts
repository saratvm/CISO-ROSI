
export interface ScenarioInputs {
  assetValue: number;
  exposureFactor: number; // 0-1
  aro: number;
  solutionCost: number;
  mitigationEffectiveness: number; // 0-1
  solutionLifespan: number;
}

export interface ScenarioCalculations {
  sle: number;
  aleCurrent: number;
  riskReduction: number;
  aleMitigated: number;
  annualCostSavings: number;
  amortizedCost: number;
  netAnnualBenefit: number;
  rosi: number; // percentage
  breakEvenMonths: number;
}

export interface Scenario {
  id: string;
  name: string;
  createdAt: string;
  inputs: ScenarioInputs;
  calculations: ScenarioCalculations;
}

export type ViewTab = 'calculator' | 'scenarios' | 'reports' | 'help';
