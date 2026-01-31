import React from 'react';
import { ShieldCheck, Loader2, Download } from 'lucide-react';
import { ViewTab } from '../types';

interface HeaderProps {
    activeTab: ViewTab;
    setActiveTab: (tab: ViewTab) => void;
    onStartExport: () => void;
    isExporting: boolean;
    onExit: () => void;
}

const Header: React.FC<HeaderProps> = ({
    activeTab,
    setActiveTab,
    onStartExport,
    isExporting,
    onExit,
}) => {
    return (
        <header className="sticky top-0 z-50 bg-anthro-bg/80 backdrop-blur-md border-b border-anthro-border">
            <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                <div className="flex items-center gap-3 cursor-pointer group" onClick={onExit}>
                    <div className="relative">
                        <div className="absolute -inset-1 bg-primary/20 rounded-lg blur opacity-0 group-hover:opacity-100 transition duration-300"></div>
                        <div className="relative w-10 h-10 bg-anthro-text rounded-lg flex items-center justify-center text-primary shadow-sm border border-primary/20">
                            <ShieldCheck size={22} strokeWidth={2} />
                        </div>
                    </div>
                    <div className="flex flex-col -space-y-1">
                        <span className="serif-heading text-xl font-bold tracking-tight text-anthro-text">
                            ROSI
                        </span>
                        <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-anthro-muted">
                            Analytics
                        </span>
                    </div>
                </div>

                <nav className="hidden md:flex items-center gap-10">
                    {[
                        { id: 'calculator', label: 'Calculator' },
                        { id: 'scenarios', label: 'Scenarios' },
                        { id: 'reports', label: 'Reports' },
                        { id: 'help', label: 'Help' },
                    ].map((tab) => (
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
                    onClick={onStartExport}
                    className="bg-primary hover:bg-primary-dark disabled:bg-primary/50 text-white px-6 py-2 rounded-full text-xs font-bold transition-all shadow-sm flex items-center gap-2 active:scale-95"
                >
                    {isExporting ? <Loader2 size={14} className="animate-spin" /> : <Download size={14} />}
                    {isExporting ? 'Generating...' : 'Export PDF'}
                </button>
            </div>
        </header>
    );
};

export default Header;
