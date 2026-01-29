
import React, { useState, useMemo, useEffect } from 'react';
import {
  BarChart3,
  Layers,
  FileText,
  HelpCircle,
  Plus,
  ArrowRight,
  Copy,
  Trash2,
  Download,
  ShieldCheck,
  Zap,
  TrendingUp,
  ExternalLink,
  ChevronRight,
  Loader2,
  Calendar,
  DollarSign,
  BarChart,
  Check,
  X
} from 'lucide-react';
import { Scenario, ScenarioInputs, ViewTab } from './types';
import { DEFAULT_INPUTS, EXAMPLE_SCENARIOS } from './constants';
import { calculateMetrics, formatCurrency } from './services/calculations';
import { exportToPDF } from './services/export';
import InputSection from './components/InputSection';
import Visualizations from './components/Visualizations';
import LandingPage from './components/LandingPage';
import { exportToFile, importFromFile } from './services/persistence';

const App: React.FC = () => {
  const [isStarted, setIsStarted] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<ViewTab>('calculator');
  const [inputs, setInputs] = useState<ScenarioInputs>(DEFAULT_INPUTS);
  const [scenarios, setScenarios] = useState<Scenario[]>([]);
  const [scenarioName, setScenarioName] = useState<string>('Draft Scenario');
  const [isExporting, setIsExporting] = useState<boolean>(false);

  // Export Selection State
  const [showExportModal, setShowExportModal] = useState<boolean>(false);
  const [selectedExportIds, setSelectedExportIds] = useState<string[]>(['draft']);

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('rosi_scenarios');
    if (saved) {
      try {
        setScenarios(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load scenarios", e);
      }
    }
  }, []);

  // Save to localStorage whenever scenarios change
  useEffect(() => {
    localStorage.setItem('rosi_scenarios', JSON.stringify(scenarios));
  }, [scenarios]);

  const currentDraftCalculations = useMemo(() => calculateMetrics(inputs), [inputs]);

  const getExecutiveSummary = (name: string, calcs: any) => {
    const { rosi } = calcs;
    if (rosi > 150) {
      return `This security investment demonstrates an exceptional financial yield of ${rosi.toFixed(1)}%. By significantly reducing the Annualized Loss Expectancy (ALE) from ${formatCurrency(calcs.aleCurrent)} to ${formatCurrency(calcs.aleMitigated)}, the proposed control effectively pays for itself within ${calcs.breakEvenMonths.toFixed(1)} months. We recommend immediate approval to capture the substantial risk reduction benefits.`;
    } else if (rosi > 0) {
      return `The proposed deployment of ${name} offers a positive Return on Security Investment of ${rosi.toFixed(1)}%. This represents a balanced approach to risk management, achieving a net annual benefit of ${formatCurrency(calcs.netAnnualBenefit)} after amortizing solution costs. The investment is financially sound and aligns with enterprise risk mitigation objectives.`;
    } else {
      return `Current modeling indicates a negative Return on Security Investment (${rosi.toFixed(1)}%) for ${name}. While the control provides risk reduction, the total cost of ownership currently outweighs the quantifiable financial benefit. We recommend evaluating alternative solutions or seeking broader operational efficiencies before proceeding with this specific implementation.`;
    }
  };

  const handleStart = (initialTab?: ViewTab) => {
    if (initialTab) {
      setActiveTab(initialTab);
    }
    setIsStarted(true);
  };

  const startExportProcess = () => {
    setShowExportModal(true);
  };

  const handleFinalExport = async () => {
    setIsExporting(true);
    setShowExportModal(false);
    try {
      await new Promise(r => setTimeout(r, 300));
      const fileName = selectedExportIds.length > 1
        ? "Multi_Scenario_ROSI_Report.pdf"
        : `${scenarioName.replace(/\s+/g, '_')}_ROSI_Report.pdf`;
      await exportToPDF('pdf-report-layout', fileName);
    } catch (err) {
      console.error("Export Error:", err);
      alert("Export failed. Please try again.");
    } finally {
      setIsExporting(false);
    }
  };

  const saveScenario = () => {
    if (scenarios.length >= 5) {
      alert("Maximum 5 scenarios allowed. Please delete one.");
      return;
    }
    const newScenario: Scenario = {
      id: crypto.randomUUID(),
      name: scenarioName || `Scenario ${scenarios.length + 1}`,
      createdAt: new Date().toISOString(),
      inputs: { ...inputs },
      calculations: { ...currentDraftCalculations },
    };
    setScenarios([...scenarios, newScenario]);
    setActiveTab('scenarios');
  };

  const deleteScenario = (id: string) => {
    setScenarios(scenarios.filter(s => s.id !== id));
  };

  const cloneScenario = (scenario: Scenario) => {
    setInputs(scenario.inputs);
    setScenarioName(`${scenario.name} (Copy)`);
    setActiveTab('calculator');
  };

  const loadExample = (ex: typeof EXAMPLE_SCENARIOS[0]) => {
    setInputs(ex.inputs);
    setScenarioName(ex.name);
  };

  const toggleExportId = (id: string) => {
    setSelectedExportIds(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const exportScenarios = useMemo(() => {
    const list = [];
    if (selectedExportIds.includes('draft')) {
      list.push({
        name: scenarioName,
        inputs,
        calculations: currentDraftCalculations,
        isDraft: true
      });
    }
    scenarios.forEach(s => {
      if (selectedExportIds.includes(s.id)) {
        list.push({
          name: s.name,
          inputs: s.inputs,
          calculations: s.calculations,
          isDraft: false
        });
      }
    });
    return list;
  }, [selectedExportIds, scenarios, inputs, currentDraftCalculations, scenarioName]);

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (window.confirm("Importing will overwrite your current saved scenarios. Do you want to continue?")) {
      try {
        console.log("Starting import process...");
        const imported = await importFromFile(file);
        console.log("Imported Scenarios:", imported);
        setScenarios(imported);
        alert(`Successfully imported ${imported.length} scenarios!`);
      } catch (err) {
        console.error(err);
        alert("Failed to import scenarios. Please check the file format.");
      }
    }
    // Reset inputs
    e.target.value = '';
  };

  if (!isStarted) {
    return <LandingPage onStart={handleStart} />;
  }

  return (
    <div className="min-h-screen pb-20 fade-in selection:bg-primary/20">
      {/* Export Selection Modal */}
      {showExportModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-anthro-text/40 backdrop-blur-sm">
          <div className="bg-anthro-card w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden border border-anthro-border">
            <div className="p-8 space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="serif-heading text-3xl font-medium">Select Scenarios</h3>
                <button onClick={() => setShowExportModal(false)} className="p-2 hover:bg-anthro-bg rounded-full transition-colors">
                  <X size={20} />
                </button>
              </div>
              <p className="text-anthro-muted text-sm leading-relaxed">
                Choose the security investment scenarios you would like to include in the Board-ready PDF report.
              </p>

              <div className="space-y-3 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
                {/* Draft Option */}
                <div
                  onClick={() => toggleExportId('draft')}
                  className={`p-4 rounded-xl border-2 cursor-pointer transition-all flex items-center justify-between ${selectedExportIds.includes('draft') ? 'border-primary bg-primary/5' : 'border-anthro-border hover:border-primary/50'
                    }`}
                >
                  <div>
                    <p className="font-bold text-sm">{scenarioName}</p>
                    <p className="text-[10px] text-anthro-muted uppercase tracking-widest mt-0.5">Current Workspace Draft</p>
                  </div>
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${selectedExportIds.includes('draft') ? 'bg-primary border-primary text-white' : 'border-anthro-border'
                    }`}>
                    {selectedExportIds.includes('draft') && <Check size={14} />}
                  </div>
                </div>

                {/* Saved Scenarios */}
                {scenarios.map(s => (
                  <div
                    key={s.id}
                    onClick={() => toggleExportId(s.id)}
                    className={`p-4 rounded-xl border-2 cursor-pointer transition-all flex items-center justify-between ${selectedExportIds.includes(s.id) ? 'border-primary bg-primary/5' : 'border-anthro-border hover:border-primary/50'
                      }`}
                  >
                    <div>
                      <p className="font-bold text-sm">{s.name}</p>
                      <p className="text-[10px] text-anthro-muted uppercase tracking-widest mt-0.5">Saved {new Date(s.createdAt).toLocaleDateString()}</p>
                    </div>
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${selectedExportIds.includes(s.id) ? 'bg-primary border-primary text-white' : 'border-anthro-border'
                      }`}>
                      {selectedExportIds.includes(s.id) && <Check size={14} />}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  onClick={() => setShowExportModal(false)}
                  className="flex-1 px-6 py-3 rounded-full border border-anthro-border font-bold text-anthro-muted hover:bg-anthro-bg transition-all"
                >
                  Cancel
                </button>
                <button
                  disabled={selectedExportIds.length === 0}
                  onClick={handleFinalExport}
                  className="flex-1 bg-primary text-white px-6 py-3 rounded-full font-bold shadow-lg shadow-primary/20 hover:bg-primary-dark transition-all disabled:opacity-50"
                >
                  Generate PDF ({selectedExportIds.length})
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Refined Sticky Header */}
      <header className="sticky top-0 z-50 bg-anthro-bg/80 backdrop-blur-md border-b border-anthro-border">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => setIsStarted(false)}
          >
            <div className="relative">
              <div className="absolute -inset-1 bg-primary/20 rounded-lg blur opacity-0 group-hover:opacity-100 transition duration-300"></div>
              <div className="relative w-10 h-10 bg-anthro-text rounded-lg flex items-center justify-center text-primary shadow-sm border border-primary/20">
                <ShieldCheck size={22} strokeWidth={2} />
              </div>
            </div>
            <div className="flex flex-col -space-y-1">
              <span className="serif-heading text-xl font-bold tracking-tight text-anthro-text">ROSI</span>
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-anthro-muted">Analytics</span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-10">
            {[
              { id: 'calculator', label: 'Calculator' },
              { id: 'scenarios', label: 'Scenarios' },
              { id: 'reports', label: 'Reports' },
              { id: 'help', label: 'Help' },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as ViewTab)}
                className={`flex items-center gap-2 text-sm font-semibold tracking-tight transition-all pb-1 border-b-2 ${activeTab === tab.id
                  ? 'text-anthro-text border-primary'
                  : 'text-anthro-muted border-transparent hover:text-anthro-text hover:border-anthro-border'
                  }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>

          <button
            disabled={isExporting}
            onClick={startExportProcess}
            className="bg-primary hover:bg-primary-dark disabled:bg-primary/50 text-white px-6 py-2 rounded-full text-xs font-bold transition-all shadow-sm flex items-center gap-2 active:scale-95"
          >
            {isExporting ? <Loader2 size={14} className="animate-spin" /> : <Download size={14} />}
            {isExporting ? 'Generating...' : 'Export PDF'}
          </button>
        </div>
      </header>

      {/* Main UI */}
      <main className="max-w-7xl mx-auto px-6 mt-8" id="main-content-view">
        {activeTab === 'calculator' && (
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
                  <h3 className="text-[10px] font-bold uppercase tracking-widest text-anthro-muted">Reference Frameworks</h3>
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
                  <p className="text-[10px] font-bold uppercase tracking-widest text-anthro-muted mb-1">Risk Exposure</p>
                  <p className="text-xl font-bold font-serif">{formatCurrency(currentDraftCalculations.aleCurrent)}</p>
                </div>
                <div className="bg-anthro-card border border-anthro-border p-5 rounded-2xl shadow-sm">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-anthro-muted mb-1">Reduction Potential</p>
                  <p className="text-xl font-bold font-serif text-primary">-{formatCurrency(currentDraftCalculations.riskReduction)}</p>
                </div>
                <div className="bg-anthro-card border border-anthro-border p-5 rounded-2xl shadow-sm">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-anthro-muted mb-1">Annual ROSI</p>
                  <p className={`text-xl font-bold font-serif ${currentDraftCalculations.rosi > 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {currentDraftCalculations.rosi.toFixed(1)}%
                  </p>
                </div>
                <div className="bg-anthro-card border border-anthro-border p-5 rounded-2xl shadow-sm">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-anthro-muted mb-1">Payback Period</p>
                  <p className="text-xl font-bold font-serif">
                    {currentDraftCalculations.breakEvenMonths < 48 ? `${currentDraftCalculations.breakEvenMonths.toFixed(1)} mo` : 'N/A'}
                  </p>
                </div>
              </div>

              <Visualizations calculations={currentDraftCalculations} />

              <div className="bg-primary/5 border border-primary/20 p-6 rounded-2xl flex items-start gap-4 shadow-sm border-l-4 border-l-primary">
                <Zap className="text-primary mt-1 shrink-0" size={20} />
                <div>
                  <h4 className="text-sm font-bold text-anthro-text">Executive Summary</h4>
                  <p className="text-sm text-anthro-muted mt-1 leading-relaxed">
                    {getExecutiveSummary(scenarioName, currentDraftCalculations)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'scenarios' && (
          <div className="space-y-8 max-w-6xl mx-auto">
            <div className="flex justify-between items-end">
              <div>
                <h2 className="serif-heading text-5xl italic">Strategy Comparison</h2>
                <p className="text-anthro-muted mt-2 text-lg">Visualizing variance across your proposed security investments.</p>
              </div>
              <button onClick={() => setActiveTab('calculator')} className="flex items-center gap-2 text-sm font-bold text-primary hover:text-primary-dark transition-colors">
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
                <button
                  className="w-full h-full border border-anthro-border bg-white text-anthro-text py-4 rounded-xl font-bold hover:bg-anthro-bg transition-all flex items-center justify-center gap-2 shadow-sm"
                >
                  <TrendingUp size={18} className="rotate-180" /> {/* Using TrendingUp rotated as a proxy for 'Upload' / Import icon if Upload is not available */}
                  Import Workspace
                </button>
              </div>
            </div>

            {scenarios.length === 0 ? (
              <div className="py-24 flex flex-col items-center justify-center border-2 border-dashed border-anthro-border rounded-3xl text-anthro-muted bg-white/50">
                <Layers size={48} className="mb-4 opacity-10" />
                <p className="text-lg font-medium">No scenarios analyzed yet.</p>
                <button onClick={() => setActiveTab('calculator')} className="mt-6 px-8 py-3 bg-primary text-white rounded-full font-bold shadow-lg shadow-primary/20">
                  Create Benchmark
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-12">
                {scenarios.map(s => (
                  <div key={s.id} className="bg-anthro-card border border-anthro-border rounded-2xl p-6 flex flex-col h-full shadow-sm hover:shadow-xl transition-all group">
                    <div className="flex justify-between items-start mb-6">
                      <h3 className="serif-heading text-2xl font-medium">{s.name}</h3>
                      <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => cloneScenario(s)} className="p-2 hover:bg-anthro-bg rounded-lg text-anthro-muted transition-colors"><Copy size={14} /></button>
                        <button onClick={() => deleteScenario(s.id)} className="p-2 hover:bg-red-50 text-red-400 rounded-lg transition-colors"><Trash2 size={14} /></button>
                      </div>
                    </div>
                    <div className="space-y-4 flex-grow">
                      <div className="flex justify-between items-center py-2 border-b border-anthro-border">
                        <span className="text-[10px] uppercase font-bold tracking-widest text-anthro-muted">Yield (ROSI)</span>
                        <span className={`text-base font-bold ${s.calculations.rosi > 0 ? 'text-primary-dark' : 'text-red-500'}`}>{s.calculations.rosi.toFixed(1)}%</span>
                      </div>
                      <div className="flex justify-between items-center py-2 border-b border-anthro-border">
                        <span className="text-[10px] uppercase font-bold tracking-widest text-anthro-muted">Payback</span>
                        <span className="text-base font-medium">{s.calculations.breakEvenMonths.toFixed(1)} mo</span>
                      </div>
                      <div className="flex justify-between items-center py-2 border-b border-anthro-border">
                        <span className="text-[10px] uppercase font-bold tracking-widest text-anthro-muted">Net Benefit</span>
                        <span className="text-base font-medium">{formatCurrency(s.calculations.netAnnualBenefit)}</span>
                      </div>
                    </div>
                    <div className="mt-8 pt-6 border-t border-anthro-border">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-medium text-anthro-muted italic">{new Date(s.createdAt).toLocaleDateString()}</span>
                        <button onClick={() => { setInputs(s.inputs); setScenarioName(s.name); setActiveTab('calculator'); }} className="text-xs font-bold text-primary flex items-center gap-1 group/btn">
                          Analyze <ChevronRight size={14} className="group-hover/btn:translate-x-0.5 transition-transform" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
        {activeTab === 'reports' && (
          <div className="max-w-4xl mx-auto space-y-12 py-12">
            <div className="text-center space-y-6">
              <div className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary-dark text-xs font-bold tracking-widest">BOARD-READY ASSETS</div>
              <h2 className="serif-heading text-6xl italic">Executive Intelligence</h2>
              <p className="text-xl text-anthro-muted max-w-2xl mx-auto font-light leading-relaxed">Generate high-fidelity, financial documentation to support your strategic security roadmap.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6">
              <div onClick={startExportProcess} className="bg-anthro-card border border-anthro-border p-10 rounded-3xl flex flex-col justify-between hover:border-primary hover:shadow-2xl transition-all cursor-pointer group active:scale-[0.98]">
                <div>
                  <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-8 group-hover:bg-primary group-hover:text-white transition-all shadow-sm">
                    {isExporting ? <Loader2 size={28} className="animate-spin" /> : <TrendingUp size={28} />}
                  </div>
                  <h3 className="serif-heading text-3xl font-medium">Strategic PDF Report</h3>
                  <p className="text-anthro-muted mt-4 leading-relaxed">Comprehensive visual analysis including waterfall models, risk coverage, and payback timelines.</p>
                </div>
                <button className="mt-10 flex items-center gap-2 font-bold text-primary group-hover:translate-x-1 transition-transform">{isExporting ? 'Generating...' : 'Download PDF Report'} <ExternalLink size={18} /></button>
              </div>
              <div className="bg-anthro-card border border-anthro-border p-10 rounded-3xl flex flex-col justify-between hover:border-primary hover:shadow-2xl transition-all cursor-pointer group active:scale-[0.98]">
                <div>
                  <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-8 group-hover:bg-primary group-hover:text-white transition-all shadow-sm"><FileText size={28} /></div>
                  <h3 className="serif-heading text-3xl font-medium">CFO Excel Model</h3>
                  <p className="text-anthro-muted mt-4 leading-relaxed">Dynamic spreadsheet with transparent ALE/ROSI formulas for internal financial auditing.</p>
                </div>
                <button className="mt-10 flex items-center gap-2 font-bold text-primary group-hover:translate-x-1 transition-transform">Export Spreadsheet <ExternalLink size={18} /></button>
              </div>
            </div>
          </div>
        )}
        {activeTab === 'help' && (
          <div className="max-w-3xl mx-auto py-12 space-y-16">
            <div className="text-center space-y-4">
              <h2 className="serif-heading text-5xl italic">Foundations & Logic</h2>
              <p className="text-anthro-muted text-lg">Understanding the financial mechanics of our risk modeling framework.</p>
            </div>
            <div className="space-y-12">
              <section className="space-y-6">
                <h3 className="serif-heading text-3xl italic">Metric Glossary</h3>
                <div className="space-y-8">
                  {[
                    { term: 'ALE (Annualized Loss Expectancy)', def: 'The projected annual cost of a specific risk event. This is the cornerstone of risk quantification.' },
                    { term: 'SLE (Single Loss Expectancy)', def: 'The total financial impact resulting from one occurrence of a risk event. Asset Value x Exposure Factor.' },
                    { term: 'ARO (Annual Rate of Occurrence)', def: 'Expected frequency of occurrence per year. ARO < 1 represents events happening over multi-year cycles.' },
                    { term: 'ROSI (Return on Security Investment)', def: 'The net value provided by a security control relative to its total cost of ownership.' },
                  ].map((item, i) => (
                    <div key={i} className="group">
                      <p className="font-bold text-xs text-primary uppercase tracking-widest mb-1">{item.term}</p>
                      <p className="text-anthro-text text-lg font-light leading-relaxed group-hover:text-anthro-text transition-colors">{item.def}</p>
                    </div>
                  ))}
                </div>
              </section>
              <section className="p-10 bg-anthro-text text-white rounded-3xl space-y-6 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full -mr-10 -mt-10 blur-3xl"></div>
                <h3 className="serif-heading text-3xl text-primary italic">Formula Transparency</h3>
                <div className="space-y-4 relative z-10">
                  <p className="text-sm font-light text-anthro-border/70 mb-4">Our methodology adheres to the NIST and FAIR standards for quantitative risk assessment.</p>
                  <code className="block text-sm font-mono p-6 bg-white/5 rounded-2xl leading-loose border border-white/10">
                    SLE = Asset Value × Exposure Factor<br />
                    ALE_initial = SLE × ARO<br />
                    Risk Reduction = ALE_initial × Mitigation %<br />
                    Amortized Cost = Total Cost / Lifespan<br />
                    ROSI = ((Risk Reduction - Amortized Cost) / Amortized Cost) × 100
                  </code>
                </div>
              </section>
            </div>
          </div>
        )}
      </main>

      {/* DEDICATED PDF EXPORT LAYOUT (Dynamic for multiple scenarios) */}
      <div id="pdf-report-layout" className="fixed top-[-9999px] left-[-9999px] w-[1100px] bg-anthro-bg p-0 space-y-0 text-anthro-text">
        {exportScenarios.map((s, idx) => (
          <div key={idx} className={`p-12 space-y-12 ${idx > 0 ? 'pt-24 border-t-2 border-anthro-border' : ''}`}>
            <div className="flex justify-between items-start border-b border-anthro-border pb-8">
              <div className="space-y-1">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-anthro-text rounded-lg flex items-center justify-center text-primary border border-primary/20">
                    <ShieldCheck size={24} />
                  </div>
                  <h1 className="serif-heading text-4xl font-bold tracking-tight">ROSI ANALYTICS</h1>
                </div>
                <p className="text-anthro-muted font-bold text-xs tracking-widest uppercase">EXECUTIVE RISK REDUCTION REPORT</p>
              </div>
              <div className="text-right">
                <p className="text-xl font-serif italic text-anthro-muted">{new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                <p className="text-xs font-bold uppercase tracking-widest text-primary-dark mt-1">Scenario Analysis {idx + 1} of {exportScenarios.length}</p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary-dark text-xs font-bold uppercase tracking-widest">
                INVESTMENT PROPOSAL: {s.name.toUpperCase()}
              </div>
              <h2 className="serif-heading text-6xl italic leading-tight">Quantifying Security Investment Return</h2>
              <div className="bg-anthro-card border border-anthro-border p-8 rounded-3xl shadow-sm border-l-8 border-l-primary">
                <h3 className="text-sm font-bold uppercase tracking-widest text-anthro-muted mb-4">Executive Summary</h3>
                <p className="text-2xl font-light leading-relaxed italic text-anthro-text">
                  "{getExecutiveSummary(s.name, s.calculations)}"
                </p>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-6">
              <div className="bg-white border border-anthro-border p-6 rounded-2xl shadow-sm">
                <div className="flex items-center gap-2 text-primary mb-2"><DollarSign size={16} /><span className="text-[10px] font-bold uppercase tracking-widest text-anthro-muted">Asset Value</span></div>
                <p className="text-2xl font-serif font-bold">{formatCurrency(s.inputs.assetValue)}</p>
              </div>
              <div className="bg-white border border-anthro-border p-6 rounded-2xl shadow-sm">
                <div className="flex items-center gap-2 text-primary mb-2"><TrendingUp size={16} /><span className="text-[10px] font-bold uppercase tracking-widest text-anthro-muted">ROSI Percentage</span></div>
                <p className="text-2xl font-serif font-bold text-primary">{s.calculations.rosi.toFixed(1)}%</p>
              </div>
              <div className="bg-white border border-anthro-border p-6 rounded-2xl shadow-sm">
                <div className="flex items-center gap-2 text-primary mb-2"><Calendar size={16} /><span className="text-[10px] font-bold uppercase tracking-widest text-anthro-muted">Payback Window</span></div>
                <p className="text-2xl font-serif font-bold">{s.calculations.breakEvenMonths.toFixed(1)} Mo</p>
              </div>
              <div className="bg-white border border-anthro-border p-6 rounded-2xl shadow-sm">
                <div className="flex items-center gap-2 text-primary mb-2"><BarChart size={16} /><span className="text-[10px] font-bold uppercase tracking-widest text-anthro-muted">Risk Reduced</span></div>
                <p className="text-2xl font-serif font-bold">{formatCurrency(s.calculations.riskReduction)}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="bg-white border border-anthro-border p-8 rounded-3xl h-full shadow-sm">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-anthro-muted mb-6">Financial Comparison</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between py-3 border-b border-anthro-border">
                      <span className="text-sm">Annualized Loss Expectancy (Initial)</span>
                      <span className="font-bold font-mono">{formatCurrency(s.calculations.aleCurrent)}</span>
                    </div>
                    <div className="flex justify-between py-3 border-b border-anthro-border">
                      <span className="text-sm">Annualized Loss Expectancy (Mitigated)</span>
                      <span className="font-bold font-mono">{formatCurrency(s.calculations.aleMitigated)}</span>
                    </div>
                    <div className="flex justify-between py-3 border-b border-anthro-border">
                      <span className="text-sm">Annual Risk Reduction Value</span>
                      <span className="font-bold font-mono text-primary">+{formatCurrency(s.calculations.riskReduction)}</span>
                    </div>
                    <div className="flex justify-between py-3 border-b border-anthro-border">
                      <span className="text-sm">Amortized Solution Cost</span>
                      <span className="font-bold font-mono text-red-500">-{formatCurrency(s.calculations.amortizedCost)}</span>
                    </div>
                    <div className="flex justify-between py-3 font-bold text-lg pt-4">
                      <span>Net Annual Strategic Benefit</span>
                      <span className="font-mono text-primary">{formatCurrency(s.calculations.netAnnualBenefit)}</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="space-y-6">
                <Visualizations calculations={s.calculations} isExporting={true} />
              </div>
            </div>

            <div className="pt-12 border-t border-anthro-border grid grid-cols-3 gap-8">
              <div className="space-y-2">
                <p className="text-[10px] font-bold uppercase tracking-widest text-anthro-muted">Methodology</p>
                <p className="text-[10px] leading-relaxed text-anthro-muted italic">Calculations follow NIST 800-30 and FAIR standards for quantitative financial risk assessment.</p>
              </div>
              <div className="space-y-2">
                <p className="text-[10px] font-bold uppercase tracking-widest text-anthro-muted">Assumptions</p>
                <p className="text-[10px] leading-relaxed text-anthro-muted italic">Asset valuation and threat frequency are based on industry benchmarks and internal audit data.</p>
              </div>
              <div className="text-right flex items-end justify-end">
                <div className="text-right">
                  <div className="w-24 h-px bg-anthro-muted ml-auto mb-2"></div>
                  <p className="text-[10px] font-bold uppercase tracking-widest">Authorized Representative</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <nav className="md:hidden fixed bottom-6 left-6 right-6 bg-anthro-text/95 backdrop-blur shadow-2xl rounded-2xl h-16 flex items-center justify-around px-4 z-50">
        {[
          { id: 'calculator', icon: <BarChart3 size={20} /> },
          { id: 'scenarios', icon: <Layers size={20} /> },
          { id: 'reports', icon: <FileText size={20} /> },
          { id: 'help', icon: <HelpCircle size={20} /> },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as ViewTab)}
            className={`p-3 transition-all rounded-xl ${activeTab === tab.id ? 'bg-primary text-white scale-110' : 'text-anthro-muted/70 hover:text-white'}`}
          >
            {tab.icon}
          </button>
        ))}
      </nav>
    </div>
  );
};

export default App;
