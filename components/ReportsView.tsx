import React from 'react';
import { Loader2, TrendingUp, ExternalLink } from 'lucide-react';

interface ReportsViewProps {
    startExportProcess: () => void;
    isExporting: boolean;
}

const ReportsView: React.FC<ReportsViewProps> = ({ startExportProcess, isExporting }) => {
    return (
        <div className="max-w-4xl mx-auto space-y-12 py-12">
            <div className="text-center space-y-6">
                <div className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary-dark text-xs font-bold tracking-widest">
                    BOARD-READY ASSETS
                </div>
                <h2 className="serif-heading text-6xl italic">Executive Intelligence</h2>
                <p className="text-xl text-anthro-muted max-w-2xl mx-auto font-light leading-relaxed">
                    Generate high-fidelity, financial documentation to support your strategic security roadmap.
                </p>
            </div>
            <div className="max-w-xl mx-auto pt-6">
                <div
                    onClick={startExportProcess}
                    className="bg-anthro-card border border-anthro-border p-10 rounded-3xl flex flex-col justify-between hover:border-primary hover:shadow-2xl transition-all cursor-pointer group active:scale-[0.98]"
                >
                    <div>
                        <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-8 group-hover:bg-primary group-hover:text-white transition-all shadow-sm">
                            {isExporting ? <Loader2 size={28} className="animate-spin" /> : <TrendingUp size={28} />}
                        </div>
                        <h3 className="serif-heading text-3xl font-medium">Strategic PDF Report</h3>
                        <p className="text-anthro-muted mt-4 leading-relaxed">
                            Comprehensive visual analysis including waterfall models, risk coverage, and payback
                            timelines.
                        </p>
                    </div>
                    <button className="mt-10 flex items-center gap-2 font-bold text-primary group-hover:translate-x-1 transition-transform">
                        {isExporting ? 'Generating...' : 'Download PDF Report'} <ExternalLink size={18} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ReportsView;
