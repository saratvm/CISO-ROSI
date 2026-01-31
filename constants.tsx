import React from 'react';
import { Shield, Database, UserCheck, Cloud } from 'lucide-react';
import { ScenarioInputs } from './types';

export const DEFAULT_INPUTS: ScenarioInputs = {
  assetValue: 1000000,
  exposureFactor: 0.5,
  aro: 0.5,
  solutionCost: 50000,
  mitigationEffectiveness: 0.5,
  solutionLifespan: 3,
};

export const EXAMPLE_SCENARIOS = [
  {
    name: 'Ransomware EDR Investment',
    icon: <Shield className="w-5 h-5" />,
    inputs: {
      assetValue: 5000000,
      exposureFactor: 0.4,
      aro: 0.3,
      solutionCost: 100000,
      mitigationEffectiveness: 0.6,
      solutionLifespan: 3,
    },
  },
  {
    name: 'Customer Database Security',
    icon: <Database className="w-5 h-5" />,
    inputs: {
      assetValue: 10000000,
      exposureFactor: 0.8,
      aro: 0.1,
      solutionCost: 250000,
      mitigationEffectiveness: 0.9,
      solutionLifespan: 5,
    },
  },
  {
    name: 'Security Awareness Training',
    icon: <UserCheck className="w-5 h-5" />,
    inputs: {
      assetValue: 1000000,
      exposureFactor: 0.2,
      aro: 1.0,
      solutionCost: 15000,
      mitigationEffectiveness: 0.4,
      solutionLifespan: 1,
    },
  },
  {
    name: 'Cloud SIEM Deployment',
    icon: <Cloud className="w-5 h-5" />,
    inputs: {
      assetValue: 2500000,
      exposureFactor: 0.5,
      aro: 0.8,
      solutionCost: 75000,
      mitigationEffectiveness: 0.7,
      solutionLifespan: 3,
    },
  },
];
