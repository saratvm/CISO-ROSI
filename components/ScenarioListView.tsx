import React from 'react';
import { ArrowRight, Download, TrendingUp, Layers, Copy, Trash2, ChevronRight } from 'lucide-react';
import { Scenario, ScenarioInputs, ViewTab } from '../types';
import { formatCurrency } from '../services/calculations';

interface ScenarioListViewProps {
    scenarios: Scenario[];
    setActiveTab: (tab: ViewTab) => void;
    setInputs: React.Dispatch<React.SetStateAction<ScenarioInputs>>;
    setScenarioName: React.Dispatch<React.SetStateAction<string>>;
    deleteScenario: (id: string) => void;
    cloneScenario: (scenario: Scenario) => void;
    handleImport: (e: React.ChangeEvent<HTMLInputElement>) => void;
    exportToFile: (scenarios: Scenario[]) => void;
}

const ScenarioListView: React.FC<ScenarioListViewProps> = ({
    scenarios,
    setActiveTab,
    setInputs,
    setScenarioName,
    deleteScenario,
    cloneScenario,
    handleImport,
    exportToFile,
}) => {
    return (
        <div className="space-y-8 max-w-6xl mx-auto">
            <div className="flex justify-between items-end">
                <div>
                    <h2 className="serif-heading text-5xl italic">Strategy Comparison</h2>
                    <p className="text-anthro-muted mt-2 text-lg">
                        Visualizing variance across your proposed security investments.
                    </p>
                </div>
                <button
                    onClick={() => setActiveTab('calculator')}
                    className="flex items-center gap-2 text-sm font-bold text-primary hover:text-primary-dark transition-colors"
                >
                    Return to Modeling <ArrowRight size={16} />
                </button>
            </div>

            <div className="flex gap-4">
                <button
                    onClick={() => exportToFile(scenarios)}
                    disabled={scenarios.length === 0}
                    className="flex-1 border border-anthro-border bg-white text-anthro-text py-4 rounded-xl font-bold hover:bg-anthro-bg transition-all flex items-center justify-center gap-2 shadow-sm disabled:opacity-50"
                >
                    <Download size={18} />
                    Export Workspace
                </button>
                <div className="flex-1 relative">
                    <input
                        type="file"
                        accept=".json"
                        onChange={handleImport}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                    />
                    <button className="w-full h-full border border-anthro-border bg-white text-anthro-text py-4 rounded-xl font-bold hover:bg-anthro-bg transition-all flex items-center justify-center gap-2 shadow-sm">
                        <TrendingUp size={18} className="rotate-180" />{' '}
                        {/* Using TrendingUp rotated as a proxy for 'Upload' / Import icon */}
                        Import Workspace
                    </button>
                </div>
            </div>

            {scenarios.length === 0 ? (
                <div className="py-24 flex flex-col items-center justify-center border-2 border-dashed border-anthro-border rounded-3xl text-anthro-muted bg-white/50">
                    <Layers size={48} className="mb-4 opacity-10" />
                    <p className="text-lg font-medium">No scenarios analyzed yet.</p>
                    <button
                        onClick={() => setActiveTab('calculator')}
                        className="mt-6 px-8 py-3 bg-primary text-white rounded-full font-bold shadow-lg shadow-primary/20"
                    >
                        Create Benchmark
                    </button>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-12">
                    {scenarios.map((s) => (
                        <div
                            key={s.id}
                            className="bg-anthro-card border border-anthro-border rounded-2xl p-6 flex flex-col h-full shadow-sm hover:shadow-xl transition-all group"
                        >
                            <div className="flex justify-between items-start mb-6">
                                <h3 className="serif-heading text-2xl font-medium">{s.name}</h3>
                                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button
                                        onClick={() => cloneScenario(s)}
                                        className="p-3 hover:bg-anthro-bg rounded-lg text-anthro-muted transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
                                        aria-label="Duplicate Scenario"
                                        title="Duplicate Scenario"
                                    >
                                        <Copy size={16} />
                                    </button>
                                    <button
                                        onClick={() => deleteScenario(s.id)}
                                        className="p-3 hover:bg-red-50 text-red-400 rounded-lg transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
                                        aria-label="Delete Scenario"
                                        title="Delete Scenario"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </div>
                            <div className="space-y-4 flex-grow">
                                <div className="flex justify-between items-center py-2 border-b border-anthro-border">
                                    <span className="text-[10px] uppercase font-bold tracking-widest text-anthro-muted">
                                        Yield (ROSI)
                                    </span>
                                    <span
                                        className={`text-base font-bold ${s.calculations.rosi > 0 ? 'text-primary-dark' : 'text-red-500'
                                            }`}
                                    >
                                        {s.calculations.rosi.toFixed(1)}%
                                    </span>
                                </div>
                                <div className="flex justify-between items-center py-2 border-b border-anthro-border">
                                    <span className="text-[10px] uppercase font-bold tracking-widest text-anthro-muted">
                                        Payback
                                    </span>
                                    <span className="text-base font-medium">
                                        {s.calculations.breakEvenMonths.toFixed(1)} mo
                                    </span>
                                </div>
                                <div className="flex justify-between items-center py-2 border-b border-anthro-border">
                                    <span className="text-[10px] uppercase font-bold tracking-widest text-anthro-muted">
                                        Net Benefit
                                    </span>
                                    <span className="text-base font-medium">
                                        {formatCurrency(s.calculations.netAnnualBenefit)}
                                    </span>
                                </div>
                            </div>
                            <div className="mt-8 pt-6 border-t border-anthro-border">
                                <div className="flex items-center justify-between">
                                    <span className="text-[10px] font-medium text-anthro-muted italic">
                                        {new Date(s.createdAt).toLocaleDateString()}
                                    </span>
                                    <button
                                        onClick={() => {
                                            setInputs(s.inputs);
                                            setScenarioName(s.name);
                                            setActiveTab('calculator');
                                        }}
                                        className="text-xs font-bold text-primary flex items-center gap-1 group/btn"
                                    >
                                        Analyze{' '}
                                        <ChevronRight
                                            size={14}
                                            className="group-hover/btn:translate-x-0.5 transition-transform"
                                        />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default ScenarioListView;
