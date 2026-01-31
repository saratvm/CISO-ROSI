import React from 'react';
import { HelpCircle } from 'lucide-react';
import { ScenarioInputs } from '../types';

interface InputSectionProps {
  inputs: ScenarioInputs;
  setInputs: React.Dispatch<React.SetStateAction<ScenarioInputs>>;
}

const Tooltip = ({ text }: { text: string }) => (
  <div className="group relative inline-block ml-1">
    <HelpCircle size={14} className="text-anthro-muted cursor-help" />
    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block w-48 p-2 bg-anthro-text text-white text-xs rounded shadow-lg z-50">
      {text}
    </div>
  </div>
);

const InputSection: React.FC<InputSectionProps> = ({ inputs, setInputs }) => {
  const handleChange = (field: keyof ScenarioInputs, value: number) => {
    setInputs((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="space-y-8 bg-anthro-card border border-anthro-border p-6 rounded-2xl">
      <div className="space-y-6">
        <h3 className="text-xs font-semibold uppercase tracking-widest text-anthro-muted">
          Risk Scenario
        </h3>

        {/* Asset Value */}
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <label className="text-sm font-medium flex items-center">
              Asset Value (USD)
              <Tooltip text="Total value of assets at risk (e.g., customer database worth $5M)" />
            </label>
            <span className="text-sm font-mono text-primary-dark font-semibold">
              ${inputs.assetValue.toLocaleString()}
            </span>
          </div>
          <input
            type="number"
            value={inputs.assetValue}
            onChange={(e) => handleChange('assetValue', Number(e.target.value))}
            className="w-full px-4 py-2 border border-anthro-border rounded-lg focus:ring-4 focus:ring-primary/20 focus:border-primary focus:outline-none text-sm bg-anthro-bg/50 transition-all duration-200"
            min="1000"
            max="100000000"
          />
        </div>

        {/* Exposure Factor */}
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <label className="text-sm font-medium flex items-center">
              Exposure Factor (%)
              <Tooltip text="% of asset value lost if incident occurs (typical ransomware: 30-60%)" />
            </label>
            <span className="text-sm font-mono text-primary-dark font-semibold">
              {(inputs.exposureFactor * 100).toFixed(0)}%
            </span>
          </div>
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={inputs.exposureFactor}
            onChange={(e) => handleChange('exposureFactor', Number(e.target.value))}
            className="w-full h-1 bg-anthro-border rounded-lg appearance-none cursor-pointer accent-primary"
          />
        </div>

        {/* ARO */}
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <label className="text-sm font-medium flex items-center">
              Annual Rate of Occurrence (ARO)
              <Tooltip text="How many times the incident is expected per year. 0.1 = once per decade." />
            </label>
            <span className="text-sm font-mono text-primary-dark font-semibold">
              {inputs.aro.toFixed(2)}
            </span>
          </div>
          <input
            type="number"
            step="0.01"
            min="0.01"
            max="10"
            value={inputs.aro}
            onChange={(e) => handleChange('aro', Number(e.target.value))}
            className="w-full px-4 py-2 border border-anthro-border rounded-lg focus:ring-4 focus:ring-primary/20 focus:border-primary focus:outline-none text-sm bg-anthro-bg/50 transition-all duration-200"
          />
          <div className="flex gap-2 mt-1">
            {[0.1, 0.5, 1, 2].map((v) => (
              <button
                key={v}
                onClick={() => handleChange('aro', v)}
                className="text-[10px] px-2 py-1 bg-anthro-bg border border-anthro-border rounded hover:bg-primary/10 transition-colors"
              >
                {v}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="pt-8 border-t border-anthro-border space-y-6">
        <h3 className="text-xs font-semibold uppercase tracking-widest text-anthro-muted">
          Solution Parameters
        </h3>

        {/* Solution Cost */}
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <label className="text-sm font-medium flex items-center">
              Solution Cost (USD)
              <Tooltip text="One-time or annual cost of the security control." />
            </label>
            <span className="text-sm font-mono text-primary-dark font-semibold">
              ${inputs.solutionCost.toLocaleString()}
            </span>
          </div>
          <input
            type="number"
            value={inputs.solutionCost}
            onChange={(e) => handleChange('solutionCost', Number(e.target.value))}
            className="w-full px-4 py-2 border border-anthro-border rounded-lg focus:ring-4 focus:ring-primary/20 focus:border-primary focus:outline-none text-sm bg-anthro-bg/50 transition-all duration-200"
            min="1000"
            max="10000000"
          />
        </div>

        {/* Mitigation Effectiveness */}
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <label className="text-sm font-medium flex items-center">
              Mitigation Effectiveness (%)
              <Tooltip text="How much this solution reduces risk probability or impact." />
            </label>
            <span className="text-sm font-mono text-primary-dark font-semibold">
              {(inputs.mitigationEffectiveness * 100).toFixed(0)}%
            </span>
          </div>
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={inputs.mitigationEffectiveness}
            onChange={(e) => handleChange('mitigationEffectiveness', Number(e.target.value))}
            className="w-full h-1 bg-anthro-border rounded-lg appearance-none cursor-pointer accent-primary"
          />
          {inputs.mitigationEffectiveness > 0.95 && (
            <p className="text-[10px] text-orange-600 font-medium">
              Warning: 95%+ effectiveness is often unrealistic.
            </p>
          )}
        </div>

        {/* Solution Lifespan */}
        <div className="space-y-2">
          <label className="text-sm font-medium block">Solution Lifespan (Years)</label>
          <div className="grid grid-cols-4 gap-2">
            {[1, 2, 3, 5].map((year) => (
              <button
                key={year}
                onClick={() => handleChange('solutionLifespan', year)}
                className={`py-2 text-sm border rounded-lg transition-all ${inputs.solutionLifespan === year
                  ? 'bg-primary border-primary text-white font-semibold'
                  : 'bg-anthro-bg border-anthro-border hover:border-primary/50'
                  }`}
              >
                {year}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default InputSection;
