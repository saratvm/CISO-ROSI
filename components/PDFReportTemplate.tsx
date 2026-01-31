import React from 'react';
import { ShieldCheck, DollarSign, TrendingUp, Calendar, BarChart } from 'lucide-react';
import { ScenarioInputs, ScenarioCalculations } from '../types';
import { formatCurrency } from '../services/calculations';

interface ExportScenario {
    name: string;
    inputs: ScenarioInputs;
    calculations: ScenarioCalculations;
    isDraft: boolean;
}

interface PDFReportTemplateProps {
    exportScenarios: ExportScenario[];
    getExecutiveSummary: (name: string, calcs: ScenarioCalculations) => string;
}

const PDFReportTemplate: React.FC<PDFReportTemplateProps> = ({
    exportScenarios,
    getExecutiveSummary,
}) => {
    return (
        <div
            id="pdf-report-layout"
            className="fixed top-[-9999px] left-[-9999px] w-[1100px] bg-anthro-bg p-0 space-y-0 text-anthro-text"
        >
            {exportScenarios.map((s, idx) => (
                <div
                    key={idx}
                    className={`p-12 space-y-12 ${idx > 0 ? 'pt-24 border-t-2 border-anthro-border' : ''}`}
                >
                    <div className="flex justify-between items-start border-b border-anthro-border pb-8">
                        <div className="space-y-1">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-anthro-text rounded-lg flex items-center justify-center text-primary border border-primary/20">
                                    <ShieldCheck size={24} />
                                </div>
                                <h1 className="serif-heading text-4xl font-bold tracking-tight">ROSI ANALYTICS</h1>
                            </div>
                            <p className="text-anthro-muted font-bold text-xs tracking-widest uppercase">
                                EXECUTIVE RISK REDUCTION REPORT
                            </p>
                        </div>
                        <div className="text-right">
                            <p className="text-xl font-serif italic text-anthro-muted">
                                {new Date().toLocaleDateString('en-US', {
                                    year: 'numeric',
                                    month: 'long',
                                    day: 'numeric',
                                })}
                            </p>
                            <p className="text-xs font-bold uppercase tracking-widest text-primary-dark mt-1">
                                Scenario Analysis {idx + 1} of {exportScenarios.length}
                            </p>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary-dark text-xs font-bold uppercase tracking-widest">
                            INVESTMENT PROPOSAL: {s.name.toUpperCase()}
                        </div>
                        <h2 className="serif-heading text-6xl italic leading-tight">
                            Quantifying Security Investment Return
                        </h2>
                        <div className="bg-anthro-card border border-anthro-border p-8 rounded-3xl shadow-sm border-l-8 border-l-primary">
                            <h3 className="text-sm font-bold uppercase tracking-widest text-anthro-muted mb-4">
                                Executive Summary
                            </h3>
                            <p className="text-2xl font-light leading-relaxed italic text-anthro-text">
                                &quot;{getExecutiveSummary(s.name, s.calculations)}&quot;
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-4 gap-6">
                        <div className="bg-white border border-anthro-border p-6 rounded-2xl shadow-sm">
                            <div className="flex items-center gap-2 text-primary mb-2">
                                <DollarSign size={16} />
                                <span className="text-[10px] font-bold uppercase tracking-widest text-anthro-muted">
                                    Asset Value
                                </span>
                            </div>
                            <p className="text-2xl font-serif font-bold">
                                {formatCurrency(s.inputs.assetValue)}
                            </p>
                        </div>
                        <div className="bg-white border border-anthro-border p-6 rounded-2xl shadow-sm">
                            <div className="flex items-center gap-2 text-primary mb-2">
                                <TrendingUp size={16} />
                                <span className="text-[10px] font-bold uppercase tracking-widest text-anthro-muted">
                                    ROSI Percentage
                                </span>
                            </div>
                            <p className="text-2xl font-serif font-bold text-primary">
                                {s.calculations.rosi.toFixed(1)}%
                            </p>
                        </div>
                        <div className="bg-white border border-anthro-border p-6 rounded-2xl shadow-sm">
                            <div className="flex items-center gap-2 text-primary mb-2">
                                <Calendar size={16} />
                                <span className="text-[10px] font-bold uppercase tracking-widest text-anthro-muted">
                                    Payback Window
                                </span>
                            </div>
                            <p className="text-2xl font-serif font-bold">
                                {s.calculations.breakEvenMonths.toFixed(1)} Mo
                            </p>
                        </div>
                        <div className="bg-white border border-anthro-border p-6 rounded-2xl shadow-sm">
                            <div className="flex items-center gap-2 text-primary mb-2">
                                <BarChart size={16} />
                                <span className="text-[10px] font-bold uppercase tracking-widest text-anthro-muted">
                                    Risk Reduced
                                </span>
                            </div>
                            <p className="text-2xl font-serif font-bold">
                                {formatCurrency(s.calculations.riskReduction)}
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-8">
                        <div className="space-y-6">
                            <div className="bg-white border border-anthro-border p-8 rounded-3xl h-full shadow-sm">
                                <h3 className="text-xs font-bold uppercase tracking-widest text-anthro-muted mb-6">
                                    Financial Comparison
                                </h3>
                                <div className="space-y-4">
                                    <div className="flex justify-between py-3 border-b border-anthro-border">
                                        <span className="text-sm">Annualized Loss Expectancy (Initial)</span>
                                        <span className="font-bold font-mono">
                                            {formatCurrency(s.calculations.aleCurrent)}
                                        </span>
                                    </div>
                                    <div className="flex justify-between py-3 border-b border-anthro-border">
                                        <span className="text-sm">Annualized Loss Expectancy (Mitigated)</span>
                                        <span className="font-bold font-mono text-primary-dark">
                                            {formatCurrency(s.calculations.aleMitigated)}
                                        </span>
                                    </div>
                                    <div className="flex justify-between py-3 border-b border-anthro-border">
                                        <span className="text-sm">Gross Risk Reduction</span>
                                        <span className="font-bold font-mono text-green-600">
                                            +{formatCurrency(s.calculations.riskReduction)}
                                        </span>
                                    </div>
                                    <div className="flex justify-between py-3 border-b border-anthro-border">
                                        <span className="text-sm">Annual Solution Cost (Amortized)</span>
                                        <span className="font-bold font-mono text-red-400">
                                            -{formatCurrency(s.calculations.amortizedCost)}
                                        </span>
                                    </div>
                                    <div className="flex justify-between py-3 pt-6">
                                        <span className="font-bold text-anthro-text">Net Annual Benefit</span>
                                        <span className="font-bold font-mono text-lg underline decoration-primary/50 underline-offset-4">
                                            {formatCurrency(s.calculations.netAnnualBenefit)}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-6">
                            <div className="bg-white border border-anthro-border p-8 rounded-3xl h-full shadow-sm">
                                <h3 className="text-xs font-bold uppercase tracking-widest text-anthro-muted mb-6">
                                    Implementation Details
                                </h3>
                                <div className="space-y-4">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="p-4 bg-anthro-bg rounded-xl border border-anthro-border">
                                            <span className="text-[10px] uppercase font-bold text-anthro-muted block mb-1">
                                                Deployment Cost
                                            </span>
                                            <span className="font-bold font-serif text-lg">
                                                {formatCurrency(s.inputs.solutionCost)}
                                            </span>
                                        </div>
                                        <div className="p-4 bg-anthro-bg rounded-xl border border-anthro-border">
                                            <span className="text-[10px] uppercase font-bold text-anthro-muted block mb-1">
                                                Lifespan
                                            </span>
                                            <span className="font-bold font-serif text-lg">
                                                {s.inputs.solutionLifespan} Years
                                            </span>
                                        </div>
                                    </div>
                                    <div className="p-6 bg-anthro-bg rounded-xl border border-anthro-border mt-4">
                                        <span className="text-[10px] uppercase font-bold text-anthro-muted block mb-2">
                                            Effectiveness vs. Reality
                                        </span>
                                        <div className="w-full bg-white rounded-full h-3 mb-2 border border-anthro-border">
                                            <div
                                                className="bg-primary h-full rounded-full"
                                                style={{ width: `${s.inputs.mitigationEffectiveness * 100}%` }}
                                            ></div>
                                        </div>
                                        <div className="flex justify-between text-xs">
                                            <span>Mitigation Power</span>
                                            <span className="font-bold">
                                                {(s.inputs.mitigationEffectiveness * 100).toFixed(0)}%
                                            </span>
                                        </div>
                                    </div>
                                    <div className="p-4 border-l-4 border-anthro-muted bg-anthro-bg/50 text-xs text-anthro-muted leading-relaxed italic">
                                        Analysis based on standard frequency (ARO: {s.inputs.aro}) and single loss
                                        expectancy models. Actual results may vary based on threat landscape evolution.
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default PDFReportTemplate;
