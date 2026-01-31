import React from 'react';
import { exportToFile } from './services/persistence';
import { useAppLogic } from './hooks/useAppLogic';

// Components
import Header from './components/Header';
import LandingPage from './components/LandingPage';
import CalculatorView from './components/CalculatorView';
import ScenarioListView from './components/ScenarioListView';
import ReportsView from './components/ReportsView';
import HelpView from './components/HelpView';
import PDFReportTemplate from './components/PDFReportTemplate';
import ExportModal from './components/ExportModal';

const App: React.FC = () => {
  const { state, actions, getExecutiveSummary } = useAppLogic();

  if (!state.isStarted) {
    return <LandingPage onStart={actions.handleStart} />;
  }

  return (
    <div className="min-h-screen pb-20 fade-in selection:bg-primary/20">
      {/* Export Selection Modal */}
      {state.showExportModal && (
        <ExportModal
          onClose={actions.closeExportModal}
          scenarios={state.scenarios}
          scenarioName={state.scenarioName}
          selectedIds={state.selectedExportIds}
          toggleId={actions.toggleExportId}
          onExport={actions.handleFinalExport}
          isExporting={state.isExporting}
        />
      )}

      {/* Header */}
      <Header
        activeTab={state.activeTab}
        setActiveTab={actions.setActiveTab}
        onStartExport={actions.startExportProcess}
        isExporting={state.isExporting}
        onExit={actions.exit}
      />

      {/* Main UI */}
      <main className="max-w-7xl mx-auto px-6 mt-8" id="main-content-view">
        {state.activeTab === 'calculator' && (
          <CalculatorView
            inputs={state.inputs}
            setInputs={actions.setInputs}
            scenarioName={state.scenarioName}
            setScenarioName={actions.setScenarioName}
            saveScenario={actions.saveScenario}
            loadExample={actions.loadExample}
            calculations={state.currentDraftCalculations}
            getExecutiveSummary={getExecutiveSummary}
          />
        )}

        {state.activeTab === 'scenarios' && (
          <ScenarioListView
            scenarios={state.scenarios}
            setActiveTab={actions.setActiveTab}
            setInputs={actions.setInputs}
            setScenarioName={actions.setScenarioName}
            deleteScenario={actions.deleteScenario}
            cloneScenario={actions.cloneScenario}
            handleImport={actions.handleImport}
            exportToFile={exportToFile}
          />
        )}

        {state.activeTab === 'reports' && (
          <ReportsView
            startExportProcess={actions.startExportProcess}
            isExporting={state.isExporting}
          />
        )}

        {state.activeTab === 'help' && <HelpView />}
      </main>

      {/* Hidden PDF Report Template */}
      <PDFReportTemplate
        exportScenarios={state.exportScenarios}
        getExecutiveSummary={getExecutiveSummary}
      />
    </div>
  );
};

export default App;
