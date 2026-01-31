import React from 'react';
import { Plus, Zap } from 'lucide-react';
import { ScenarioInputs, ScenarioCalculations } from '../types';
import { EXAMPLE_SCENARIOS } from '../constants';
import { formatCurrency } from '../services/calculations';
import InputSection from './InputSection';
import Visualizations from './Visualizations';

interface CalculatorViewProps {
    inputs: ScenarioInputs;
    setInputs: React.Dispatch<React.SetStateAction<ScenarioInputs>>;
    scenarioName: string;
    setScenarioName: React.Dispatch<React.SetStateAction<string>>;
    saveScenario: () => void;
    loadExample: (ex: (typeof EXAMPLE_SCENARIOS)[0]) => void;
    calculations: ScenarioCalculations;
    getExecutiveSummary: (name: string, calcs: ScenarioCalculations) => string;
}

const CalculatorView: React.FC<CalculatorViewProps> = ({
    inputs,
    setInputs,
    scenarioName,
    setScenarioName,
    saveScenario,
    loadExample,
    calculations,
    getExecutiveSummary,
}) => {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 space-y-6">
                <div className="bg-anthro-card border border-anthro-border p-6 rounded-2xl shadow-sm">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="serif-heading text-3xl font-medium italic">Financial Modeling</h2>
                        <input
                            className="text-sm px-2 py-1 bg-anthro-bg rounded-md border border-transparent focus:border-primary focus:bg-white outline-none transition-all w-40"
                            value={scenarioName}
                            onChange={(e) => setScenarioName(e.target.value)}
                            placeholder="Scenario Name..."
                        />
                    </div>
                    <InputSection inputs={inputs} setInputs={setInputs} />
                    <button
                        onClick={saveScenario}
                        className="w-full mt-6 bg-anthro-text text-white py-4 rounded-xl font-bold hover:bg-black transition-all flex items-center justify-center gap-2 group shadow-lg active:scale-[0.98]"
                    >
                        <Plus size={18} className="group-hover:rotate-90 transition-transform" />
                        Save to Comparison
                    </button>
                </div>

                <div className="space-y-4">
                    <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                        <h3 className="text-[10px] font-bold uppercase tracking-widest text-anthro-muted">
                            Reference Frameworks
                        </h3>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                        {EXAMPLE_SCENARIOS.map((ex, i) => (
                            <button
                                key={i}
                                onClick={() => loadExample(ex)}
                                className="p-4 bg-anthro-card border border-anthro-border rounded-xl text-left hover:border-primary/50 transition-all flex items-start gap-3 group shadow-sm"
                            >
                                <div className="p-2 bg-anthro-bg rounded-lg text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                                    {ex.icon}
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-anthro-text">{ex.name}</p>
                                    <p className="text-[10px] text-anthro-muted mt-1 leading-tight">Apply presets</p>
                                </div>
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <div className="lg:col-span-7 space-y-8">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <div className="bg-anthro-card border border-anthro-border p-5 rounded-2xl shadow-sm">
                        <p className="text-[10px] font-bold uppercase tracking-widest text-anthro-muted mb-1">
                            Risk Exposure
                        </p>
                        <p className="text-xl font-bold font-serif">{formatCurrency(calculations.aleCurrent)}</p>
                    </div>
                    <div className="bg-anthro-card border border-anthro-border p-5 rounded-2xl shadow-sm">
                        <p className="text-[10px] font-bold uppercase tracking-widest text-anthro-muted mb-1">
                            Reduction Potential
                        </p>
                        <p className="text-xl font-bold font-serif text-primary">
                            -{formatCurrency(calculations.riskReduction)}
                        </p>
                    </div>
                    <div className="bg-anthro-card border border-anthro-border p-5 rounded-2xl shadow-sm">
                        <p className="text-[10px] font-bold uppercase tracking-widest text-anthro-muted mb-1">
                            Annual ROSI
                        </p>
                        <p
                            className={`text-xl font-bold font-serif ${calculations.rosi > 0 ? 'text-green-600' : 'text-red-600'
                                }`}
                        >
                            {calculations.rosi.toFixed(1)}%
                        </p>
                    </div>
                    <div className="bg-anthro-card border border-anthro-border p-5 rounded-2xl shadow-sm">
                        <p className="text-[10px] font-bold uppercase tracking-widest text-anthro-muted mb-1">
                            Payback Period
                        </p>
                        <p className="text-xl font-bold font-serif">
                            {calculations.breakEvenMonths < 48
                                ? `${calculations.breakEvenMonths.toFixed(1)} mo`
                                : 'N/A'}
                        </p>
                    </div>
                </div>

                <Visualizations calculations={calculations} />

                <div className="bg-primary/5 border border-primary/20 p-6 rounded-2xl flex items-start gap-4 shadow-sm border-l-4 border-l-primary">
                    <Zap className="text-primary mt-1 shrink-0" size={20} />
                    <div>
                        <h4 className="text-sm font-bold text-anthro-text">Executive Summary</h4>
                        <p className="text-sm text-anthro-muted mt-1 leading-relaxed">
                            {getExecutiveSummary(scenarioName, calculations)}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CalculatorView;
