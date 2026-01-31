import { useState, useEffect, useMemo } from 'react';
import { Scenario, ScenarioInputs, ViewTab, ScenarioCalculations } from '../types';
import { DEFAULT_INPUTS, EXAMPLE_SCENARIOS } from '../constants';
import { calculateMetrics, formatCurrency } from '../services/calculations';
import { exportToPDF } from '../services/export';
import { importFromFile } from '../services/persistence';

export const useAppLogic = () => {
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
                console.error('Failed to load scenarios', e);
            }
        }
    }, []);

    // Save to localStorage whenever scenarios change
    useEffect(() => {
        localStorage.setItem('rosi_scenarios', JSON.stringify(scenarios));
    }, [scenarios]);

    const currentDraftCalculations = useMemo(() => calculateMetrics(inputs), [inputs]);

    const getExecutiveSummary = (name: string, calcs: ScenarioCalculations) => {
        const { rosi } = calcs;
        if (rosi > 150) {
            return `This security investment demonstrates an exceptional financial yield of ${rosi.toFixed(1)}%. By significantly reducing the Annualized Loss Expectancy (ALE) from ${formatCurrency(calcs.aleCurrent)} to ${formatCurrency(calcs.aleMitigated)}, the proposed control effectively pays for itself within ${calcs.breakEvenMonths.toFixed(1)} months. We recommend immediate approval to capture the substantial risk reduction benefits.`;
        } else if (rosi > 0) {
            return `The proposed deployment of ${name} offers a positive Return on Security Investment of ${rosi.toFixed(1)}%. This represents a balanced approach to risk management, achieving a net annual benefit of ${formatCurrency(calcs.netAnnualBenefit)} after amortizing solution costs. The investment is financially sound and aligns with enterprise risk mitigation objectives.`;
        } else {
            return `Current modeling indicates a negative Return on Security Investment (${rosi.toFixed(1)}%) for ${name}. While the control provides risk reduction, the total cost of ownership currently outweighs the quantifiable financial benefit. We recommend evaluating alternative solutions or seeking broader operational efficiencies before proceeding with this specific implementation.`;
        }
    };

    const actions = {
        handleStart: (initialTab?: ViewTab) => {
            if (initialTab) setActiveTab(initialTab);
            setIsStarted(true);
        },
        exit: () => setIsStarted(false),

        startExportProcess: () => setShowExportModal(true),
        closeExportModal: () => setShowExportModal(false),

        handleFinalExport: async () => {
            setIsExporting(true);
            setShowExportModal(false);
            try {
                await new Promise((r) => setTimeout(r, 300));
                const fileName =
                    selectedExportIds.length > 1
                        ? 'Multi_Scenario_ROSI_Report.pdf'
                        : `${scenarioName.replace(/\s+/g, '_')}_ROSI_Report.pdf`;
                await exportToPDF('pdf-report-layout', fileName);
            } catch (err) {
                console.error('Export Error:', err);
                alert('Export failed. Please try again.');
            } finally {
                setIsExporting(false);
            }
        },

        saveScenario: () => {
            if (scenarios.length >= 5) {
                alert('Maximum 5 scenarios allowed. Please delete one.');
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
        },

        deleteScenario: (id: string) => {
            setScenarios(scenarios.filter((s) => s.id !== id));
        },

        cloneScenario: (scenario: Scenario) => {
            setInputs(scenario.inputs);
            setScenarioName(`${scenario.name} (Copy)`);
            setActiveTab('calculator');
        },

        loadExample: (ex: (typeof EXAMPLE_SCENARIOS)[0]) => {
            setInputs(ex.inputs);
            setScenarioName(ex.name);
        },

        toggleExportId: (id: string) => {
            setSelectedExportIds((prev) =>
                prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
            );
        },

        handleImport: async (e: React.ChangeEvent<HTMLInputElement>) => {
            const file = e.target.files?.[0];
            if (!file) return;

            if (
                window.confirm(
                    'Importing will overwrite your current saved scenarios. Do you want to continue?'
                )
            ) {
                try {
                    console.log('Starting import process...');
                    const imported = await importFromFile(file);
                    console.log('Imported Scenarios:', imported);
                    setScenarios(imported);
                    alert(`Successfully imported ${imported.length} scenarios!`);
                } catch (err) {
                    console.error(err);
                    alert('Failed to import scenarios. Please check the file format.');
                }
            }
            // Reset inputs
            e.target.value = '';
        },

        setInputs,
        setScenarioName,
        setActiveTab,
    };

    const exportScenarios = useMemo(() => {
        const list = [];
        if (selectedExportIds.includes('draft')) {
            list.push({
                name: scenarioName,
                inputs,
                calculations: currentDraftCalculations,
                isDraft: true,
            });
        }
        scenarios.forEach((s) => {
            if (selectedExportIds.includes(s.id)) {
                list.push({
                    name: s.name,
                    inputs: s.inputs,
                    calculations: s.calculations,
                    isDraft: false,
                });
            }
        });
        return list;
    }, [selectedExportIds, scenarios, inputs, currentDraftCalculations, scenarioName]);

    return {
        state: {
            isStarted,
            activeTab,
            inputs,
            scenarios,
            scenarioName,
            isExporting,
            showExportModal,
            selectedExportIds,
            currentDraftCalculations,
            exportScenarios,
        },
        actions,
        getExecutiveSummary,
    };
};
