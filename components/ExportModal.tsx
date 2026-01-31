import React from 'react';
import { X, Check } from 'lucide-react';
import { Scenario } from '../types';

interface ExportModalProps {
    onClose: () => void;
    scenarios: Scenario[];
    scenarioName: string;
    selectedIds: string[];
    toggleId: (id: string) => void;
    onExport: () => void;
    isExporting: boolean; // Added prop for disabled state consistency
}

const ExportModal: React.FC<ExportModalProps> = ({
    onClose,
    scenarios,
    scenarioName,
    selectedIds,
    toggleId,
    onExport,
    isExporting,
}) => {
    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-anthro-text/40 backdrop-blur-sm">
            <div className="bg-anthro-card w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden border border-anthro-border">
                <div className="p-8 space-y-6">
                    <div className="flex justify-between items-center">
                        <h3 className="serif-heading text-3xl font-medium">Select Scenarios</h3>
                        <button
                            onClick={onClose}
                            className="p-2 hover:bg-anthro-bg rounded-full transition-colors"
                        >
                            <X size={20} />
                        </button>
                    </div>
                    <p className="text-anthro-muted text-sm leading-relaxed">
                        Choose the security investment scenarios you would like to include in the Board-ready PDF
                        report.
                    </p>

                    <div className="space-y-3 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
                        {/* Draft Option */}
                        <div
                            onClick={() => toggleId('draft')}
                            className={`p-4 rounded-xl border-2 cursor-pointer transition-all flex items-center justify-between ${selectedIds.includes('draft')
                                    ? 'border-primary bg-primary/5'
                                    : 'border-anthro-border hover:border-primary/50'
                                }`}
                        >
                            <div>
                                <p className="font-bold text-sm">{scenarioName}</p>
                                <p className="text-[10px] text-anthro-muted uppercase tracking-widest mt-0.5">
                                    Current Workspace Draft
                                </p>
                            </div>
                            <div
                                className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${selectedIds.includes('draft')
                                        ? 'bg-primary border-primary text-white'
                                        : 'border-anthro-border'
                                    }`}
                            >
                                {selectedIds.includes('draft') && <Check size={14} />}
                            </div>
                        </div>

                        {/* Saved Scenarios */}
                        {scenarios.map((s) => (
                            <div
                                key={s.id}
                                onClick={() => toggleId(s.id)}
                                className={`p-4 rounded-xl border-2 cursor-pointer transition-all flex items-center justify-between ${selectedIds.includes(s.id)
                                        ? 'border-primary bg-primary/5'
                                        : 'border-anthro-border hover:border-primary/50'
                                    }`}
                            >
                                <div>
                                    <p className="font-bold text-sm">{s.name}</p>
                                    <p className="text-[10px] text-anthro-muted uppercase tracking-widest mt-0.5">
                                        Saved {new Date(s.createdAt).toLocaleDateString()}
                                    </p>
                                </div>
                                <div
                                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${selectedIds.includes(s.id)
                                            ? 'bg-primary border-primary text-white'
                                            : 'border-anthro-border'
                                        }`}
                                >
                                    {selectedIds.includes(s.id) && <Check size={14} />}
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="flex gap-4 pt-4">
                        <button
                            onClick={onClose}
                            className="flex-1 px-6 py-3 rounded-full border border-anthro-border font-bold text-anthro-muted hover:bg-anthro-bg transition-all"
                        >
                            Cancel
                        </button>
                        <button
                            disabled={selectedIds.length === 0 || isExporting}
                            onClick={onExport}
                            className="flex-1 bg-primary text-white px-6 py-3 rounded-full font-bold shadow-lg shadow-primary/20 hover:bg-primary-dark transition-all disabled:opacity-50"
                        >
                            Generate PDF ({selectedIds.length})
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ExportModal;
